// The folder rules. Every list, label line, number and previous/next link on the
// site is worked out here from the paths of the content files. No file ever
// lists another file.
//
//   a file                      is a page (a "post")
//   a folder with index.md      is a page that lists what is inside it
//   a folder without index.md   is a heading on the page above
//   01-name                     one to three digits and a hyphen give a number and a position
import { getCollection, type CollectionEntry } from 'astro:content';

type Entry = CollectionEntry<'content'>;

/** A file that is a page of its own. */
export interface Post {
  path: string; // "library/semester-1/operating-systems/lectures/07-round-robin"
  folder: string; // the path of the folder it is in
  number: string | null; // "07", or null
  title: string;
  description?: string;
  date: Date;
  edited?: Date;
  draft: boolean; // its title starts with "[Draft]": built, but not on Home or in the feed
  entry: Entry;
}

/** One heading's worth of a folder page: its files, then links to folders that have their own page. */
export interface Group {
  heading: string | null; // null for what sits directly in the folder
  files: Post[];
  links: string[]; // folder paths
}

/** One step of a label line. */
export interface Crumb {
  text: string;
  href: string | null; // null for a folder without a page
}

/** The three sections, in header order. They always get a page, index file or not. */
export const SECTIONS = ['library', 'projects', 'blog'];

// What one file is called when counting, per section: "9 pages", "1 post".
const NOUN: Record<string, string> = { library: 'page', projects: 'part', blog: 'post' };

// ── Reading names ──

// A post waiting for the owner's approval has a title that starts with "[Draft]".
// It is built, and listed in its folder and in Search, so it can be read on a
// phone; Home and the feed leave it out until the mark comes off.
const DRAFT = /^\[Draft\]/;

const last = (path: string) => path.slice(path.lastIndexOf('/') + 1);
const parentOf = (path: string) => (path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '');

/** "07-round-robin" gives "07". Four digits (a year) is not a number. */
export function numberOf(path: string): string | null {
  const match = /^(\d{1,3})-/.exec(last(path));
  return match ? match[1] : null;
}

/** A folder without an index is shown by its name: "02-guest-talks" gives "Guest talks". */
export function headingOf(folder: string): string {
  const words = last(folder).replace(/^\d{1,3}-/, '').replaceAll('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export const hrefOf = (path: string) => `/${path}/`;

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

// ── Loading ──

// Today as YYYY-MM-DD, on the machine that builds the site. (Tests set GCK_TODAY
// so that their results do not depend on the day they are run.)
function today() {
  if (process.env.GCK_TODAY) return process.env.GCK_TODAY;
  const now = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

/** Reads every entry once and answers every question a page can ask. */
async function build() {
  const entries = await getCollection('content');

  const indexes = new Map<string, Entry>(); // folder path, to its index entry
  const posts = new Map<string, Post>(); // post path, to the post

  for (const entry of entries) {
    if (entry.id === 'index') continue; // a file at the very top named index is not a page
    if (entry.id.endsWith('/index')) {
      indexes.set(entry.id.slice(0, -'/index'.length), entry);
      continue;
    }
    if (!entry.data.date) {
      throw new Error(`${entry.filePath}: a post needs a date. Add "date: YYYY-MM-DD" to the top of the file.`);
    }
    // A post dated in the future is held back: it is built and listed only by a
    // build made on or after its date. While writing (npm run dev) it shows.
    if (!import.meta.env.DEV && entry.data.date.toISOString().slice(0, 10) > today()) {
      console.info(`[tree] held back until ${entry.data.date.toISOString().slice(0, 10)}: ${entry.id}`);
      continue;
    }
    posts.set(entry.id, {
      path: entry.id,
      folder: parentOf(entry.id),
      number: numberOf(entry.id),
      title: entry.data.title,
      description: entry.data.description,
      date: entry.data.date,
      edited: entry.data.edited,
      draft: DRAFT.test(entry.data.title),
      entry,
    });
  }

  // foo.md and foo/index.md would both be the page /foo/.
  for (const [folder, index] of indexes) {
    const clash = posts.get(folder);
    if (clash) {
      throw new Error(`${clash.entry.filePath} and ${index.filePath} both want the address /${folder}/. Rename or remove one.`);
    }
  }
  // foo.md beside a folder foo/ (even one with no index) would hide everything
  // in the folder: the file takes the address and nothing lists the folder.
  for (const path of [...posts.keys(), ...indexes.keys()]) {
    for (let above = parentOf(path); above; above = parentOf(above)) {
      const clash = posts.get(above);
      if (clash) {
        throw new Error(`${clash.entry.filePath} has the same name as the folder beside it (${above}/). Rename one, or move the file into the folder as index.md.`);
      }
    }
  }
  // A file at the top named after a section would fight the section's page.
  for (const section of SECTIONS) {
    const clash = posts.get(section);
    if (clash) throw new Error(`${clash.entry.filePath} has the same name as the ${section} section. Rename it.`);
  }

  // Every folder that holds a post or an index, at any depth. A folder with
  // no Markdown in it (images, figure files) never appears here.
  const folders = new Set<string>(SECTIONS);
  for (const path of [...posts.keys(), ...indexes.keys()].flatMap((p) => [p, parentOf(p)])) {
    for (let folder = path; folder; folder = parentOf(folder)) {
      if (!posts.has(folder)) folders.add(folder);
    }
  }

  const hasIndex = (folder: string) => indexes.has(folder);
  /** A folder has its own page if it has an index, or is one of the three sections. */
  const hasPage = (folder: string) => hasIndex(folder) || SECTIONS.includes(folder);
  const titleOf = (folder: string) => indexes.get(folder)?.data.title ?? headingOf(folder);

  // ── Order ──

  // Numbered first, by number; then the rest, newest first.
  function byOrder(a: Post, b: Post) {
    if (a.number && b.number) return Number(a.number) - Number(b.number) || a.path.localeCompare(b.path, 'en');
    if (a.number) return -1;
    if (b.number) return 1;
    return b.date.valueOf() - a.date.valueOf() || a.path.localeCompare(b.path, 'en');
  }

  // Folders by name; a number at the start of the name is honoured.
  function byFolderOrder(a: string, b: string) {
    const na = numberOf(a);
    const nb = numberOf(b);
    if (na && nb) return Number(na) - Number(nb) || a.localeCompare(b, 'en');
    if (na) return -1;
    if (nb) return 1;
    return a.localeCompare(b, 'en');
  }

  const filesIn = (folder: string) => [...posts.values()].filter((post) => post.folder === folder).sort(byOrder);
  const foldersIn = (folder: string) => [...folders].filter((f) => parentOf(f) === folder && f !== folder).sort(byFolderOrder);
  const filesBelow = (folder: string) => [...posts.values()].filter((post) => post.path.startsWith(folder + '/'));

  // Two files with the same number still build, with a warning.
  for (const folder of folders) {
    const seen = new Map<number, string>(); // by value, so 01, 1 and 001 count as the same
    for (const post of filesIn(folder)) {
      if (!post.number) continue;
      const other = seen.get(Number(post.number));
      if (other) console.warn(`[tree] ${other} and ${post.path} share the number ${Number(post.number)}.`);
      seen.set(Number(post.number), post.path);
    }
  }

  // ── What a folder's page lists ──

  // The files directly inside, then links to child folders that have their own
  // page (the walk stops there), then each child folder without a page as a
  // heading, followed by the same steps for that folder.
  function listing(folder: string, heading: string | null = null): Group[] {
    const children = foldersIn(folder);
    const own: Group = { heading, files: filesIn(folder), links: children.filter(hasPage) };
    const groups = own.files.length || own.links.length ? [own] : [];
    for (const child of children.filter((c) => !hasPage(c))) {
      groups.push(...listing(child, heading ? `${heading} / ${headingOf(child)}` : headingOf(child)));
    }
    return groups;
  }

  // "9 lectures · 1 webinars": every file below, at any depth, counted by the
  // heading it sits under on this folder's page. The word is the folder's name
  // exactly as written, never adjusted for one or many. Loose files, which
  // have no folder to name them, are "more" when they sit beside headed
  // groups ("9 lectures · 1 more"); when a folder holds nothing but loose
  // files, they take the section's own word ("4 pages").
  function countOf(folder: string): string {
    const LOOSE = ''; // stands for "not under a heading" while counting
    const noun = NOUN[folder.split('/')[0]] ?? 'page';
    const tally = new Map<string, number>();
    for (const post of filesBelow(folder)) {
      const child = folder + '/' + post.path.slice(folder.length + 1).split('/')[0];
      const headed = folders.has(child) && !hasPage(child);
      const word = headed ? headingOf(child).toLowerCase() : LOOSE;
      tally.set(word, (tally.get(word) ?? 0) + 1);
    }
    // Headed groups first, loose files last: "9 lectures · 1 webinars · 1 more".
    const parts = [...tally].sort(([a], [b]) => Number(a === LOOSE) - Number(b === LOOSE));
    const onlyLoose = parts.length === 1 && parts[0][0] === LOOSE;
    const loose = (n: number) => (onlyLoose ? `${n} ${n === 1 ? noun : noun + 's'}` : `${n} more`);
    return parts.map(([word, n]) => (word === LOOSE ? loose(n) : `${n} ${word}`)).join(' · ');
  }

  // ── Around a page ──

  /** The folders above a path, top first, as label-line steps. */
  function crumbs(path: string): Crumb[] {
    const steps: Crumb[] = [];
    for (let folder = parentOf(path); folder; folder = parentOf(folder)) {
      steps.unshift({ text: titleOf(folder), href: hasPage(folder) ? hrefOf(folder) : null });
    }
    return steps;
  }

  /** How AI was used on a page: its own `ai` field, or the one from the nearest
   *  folder above whose index has it. "none" stops the search and shows nothing. */
  function aiUseOf(path: string): string | null {
    for (let at = path; at; at = parentOf(at)) {
      const ai = (posts.get(at)?.entry ?? indexes.get(at))?.data.ai;
      if (ai) return ai.toLowerCase() === 'none' ? null : ai;
    }
    return null;
  }

  /** Previous and next: only for a numbered file, among the numbered files of
   *  its own folder. A number in the name means "part of a sequence"; a file
   *  without one stands alone. The chain never leaves the folder. */
  function neighbours(post: Post) {
    if (!post.number) return { previous: null, next: null };
    const files = filesIn(post.folder).filter((file) => file.number);
    const at = files.findIndex((file) => file.path === post.path);
    return { previous: files[at - 1] ?? null, next: files[at + 1] ?? null };
  }

  const inSection = (post: Post) => SECTIONS.includes(post.path.split('/')[0]) && post.path.includes('/');
  /** Every post in the three sections, newest first. */
  /** (Posts with the same date keep a fixed order, by path, so a build never shuffles them.) */
  const allPosts = [...posts.values()]
    .filter(inSection)
    .sort((a, b) => b.date.valueOf() - a.date.valueOf() || a.path.localeCompare(b.path, 'en'));
  /** The same, without drafts: what Home and the feed show. */
  const approved = allPosts.filter((post) => !post.draft);
  /** Files outside the sections, such as about.md: pages of their own, listed nowhere. */
  const standalone = [...posts.values()].filter((post) => !inSection(post));
  /** Folders that get a page. */
  const pages = [...folders].filter(hasPage);

  return { posts, indexes, allPosts, approved, standalone, pages, hasPage, titleOf, listing, countOf, crumbs, aiUseOf, neighbours };
}

let cached: ReturnType<typeof build> | undefined;

/** The tree, built once per build (and afresh on each request in dev, so edits show). */
export function getTree() {
  if (import.meta.env.DEV) return build();
  return (cached ??= build());
}
