import rss from '@astrojs/rss';
import { getTree, hrefOf } from '../lib/tree';

// Generates /rss.xml at build time so readers can subscribe. Every post in
// the three sections is in it, newest first, except drafts ("[Draft]" titles):
// a reader of the feed sees a post once it is approved.
export async function GET(context) {
  const tree = await getTree();
  return rss({
    title: 'gck.sh',
    description: 'Writing and notes by Chennakeshava Gudapalli.',
    site: context.site,
    items: tree.approved.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: hrefOf(post.path),
    })),
  });
}
