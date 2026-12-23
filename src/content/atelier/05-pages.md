---
title: "Pages"
date: 2026-11-29
description: "The parts every page is assembled from, and the rules behind them."
---

None of this is typed in a post. It is put around your writing when the site is built.

## The shell

- **Header:** the site's name, the three sections, and the light and dark switch. The section you are in is shown in the text colour.
- **Footer:** About, Search and RSS. On a short page it sits at the bottom of the screen; on a long page it comes after the content.
- **Light and dark:** the site follows your device. The switch overrides that and remembers your choice on this device. Switching back to your device's own theme ends the override, and the site follows the device again.
- **Page changes:** a short cross-fade, where the browser supports it. It is switched off for readers who ask their device for less motion.

## Around a post

```text
LIBRARY · CANVAS LAB 06                the path
Animation                              the title
(the description)                      the intro line
14 MAY 2026                            the dates

(your writing)

PREVIOUS · 05          NEXT · 07       numbered files only
```

In the path, the parts in the link colour can be tapped and the grey parts cannot. The intro line is the `description` field. "Edited" appears only when the `edited` field is set.

## AI use

A yellow band under the header says how AI was used on the page. It scrolls away with the page. Every page of the [AI / ML Course](/library/ai-ml-course/) has one.

```text
AI use: Generated with Opus 4.6.
Knowledge sourced from lecture
materials.
```

The words after "AI use:" are the `ai` field, from the page itself or from the nearest folder above that has one. A page with no such field anywhere above it has no band. "Generated" means that AI produced the text, and "written" means that a person did.

## Lists

A folder's page lists what is below it in up to three forms.

| What is listed | Each row shows |
| --- | --- |
| Numbered files | The number, then the title |
| Files with no number | The date, the title, the description |
| Folders with their own page | The title, a count on the line below, the description |

A heading above a group, such as Lectures, is set in italic capitals. It is a real heading, so a screen reader can jump to it.

## Home

Home shows the 6 newest posts across the three sections, with at most 3 from any one subject, then a way in to each section.

## Search

Search looks only at titles and descriptions. Nothing is listed until you type. Each result is a card; a post with your word in its title comes before one that has it only in its description, and the matched words are marked.

## Not found

An address with no page shows a short message with links to Search and the three sections.

## Kept out of sight

A page outside the three sections, such as About, is reachable by its address but is absent from Home, Search and the feed. The Atelier is also left out of the sitemap that search engines read.
