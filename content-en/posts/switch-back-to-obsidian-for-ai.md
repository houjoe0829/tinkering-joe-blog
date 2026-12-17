---
author: "Joe"
date: 2026-07-04T12:00:00+08:00
description: "Notes from moving back from Notion to Obsidian, driven entirely by AI: CLI control, third-party plugins, and the peace of mind that comes with local-first data."
draft: false
tags: ["Tech & Tinkering"]
title: "Switching Back to Obsidian: This Time, It's Because of AI"
---

In an AI era where churning out content is getting cheaper by the day, I still need a cozy home for my notes. It's a warehouse where personal ideas settle, a workbench for shaping what I want to say, and most importantly, the best long-term context for collaborating with AI.

By pure coincidence, I recently gave Obsidian another try. The moment AI could take full control of Obsidian, that sense of ownership hit me right away.

By "take control," I don't just mean AI helping write, edit, and organize notes. That's table stakes now. Other AI tools can read and write to Obsidian freely, so the doors are wide open in every direction. On top of that, AI can actually use Obsidian's official CLI to customize the app directly, mostly by adding CSS snippets to tweak how notes render just the way I like.

So I set up my favorite table styling, adjusted how flowcharts look, tweaked line height and paragraph spacing, and so on.

![Custom table and rendering styles](/images/posts/switch-back-to-obsidian-for-ai/notion-ai-plugin.webp)

The other big draw is also AI: a third-party plugin called Claudian. It lets you hook into local agents already installed on your machine, like Claude Code, Codex, OpenCode, or Pi, to edit documents right inside Obsidian. No need to pay extra for something like Notion AI. Saving that subscription cost is a pretty big motivator on its own.

<img src="/images/posts/switch-back-to-obsidian-for-ai/claudian-plugin.webp" alt="Claudian plugin" width="423" />

Of course, Obsidian still has all the things I already liked about it before.

- Completely local-first. Even when you're offline, nothing breaks, and you don't even get a warning banner. Compare that to Notion, a cloud-first product: sure, it has offline support, but features get stripped back, and every time your connection flickers, an offline notice pops up. If you use it in mainland China, you'll see that banner a lot.
- True ownership of your data. Plenty of tools let you export your data, but that isn't the same as actually owning it. Obsidian stores everything as plain files and folders, and every document is standard Markdown. You're not just free to export it; you can open and edit it directly with any other app.
- Total customizability. Honestly, this is a double-edged sword. I used to be a huge fan of Notion, and I still am. If you only care about working out of the box, Notion is still the best note and doc tool to pair with AI. Obsidian requires tinkering. If you don't tinker with it, you're honestly better off with Apple Notes. But if, like me, you're already used to AI coding and comfortable with the folder structure of a source code repo, then all that tinkering turns into serious playability. From themes to countless third-party plugins (every plugin mentioned in this post can be searched directly in the official plugin directory), all the way down to code-level customization, the possibilities are pretty much endless.

## Moving into Obsidian

Once you decide to switch to Obsidian, the first hurdle always seems to be migrating your data.

The thing is, moving has only gotten easier. I've bounced from Yinxiang Biji (Evernote's China edition) to Evernote, then to Bear, then to Notion, back and forth a few times. After a few rounds, I realized a lot of notes are just work-in-progress scratch files that never needed to be moved in the first place. Migrating on demand is plenty.

You don't have to treat migration as a one-shot event either. It's more of an ongoing process. Spread it out over time, and a big headache breaks down into tiny, manageable pieces.

AI can also speed up the move.

These days I mostly rely on AI to migrate things. Whenever there's something I want to bring over, I hand AI a Notion page link and talk through the rules I want followed. It writes a script to handle the whole flow, and once the workflow stabilizes, I save it as a reusable Skill so future migrations just run by the book.

One quick note: Obsidian also has an official import plugin called Importer, which supports migrating from almost every major note app. You can check out the official guide here: [https://obsidian.md/help/import/notion](https://obsidian.md/help/import/notion)

## Working through habit clashes

After using Notion for years, its habits are baked into my muscle memory. Switching to Obsidian meant adjusting to a few different ways of doing things.

### The biggest clash: content structure

In Notion, a page is both content and a container. That gives you tons of freedom: you can build a tree hierarchy or wire things together with bidirectional links. Obsidian doesn't work like that. Folders are containers, and notes only hold content, which means you have to rely on folders and subfolders to build your structure.

My approach is to put everything on the same topic into one folder and create an index note inside it, my beloved README. Anyone familiar with code repositories will get this immediately. Really, every folder can have its own README, making it quick for both me and AI to grasp what's inside and what the folder is for.

### The second clash: replacing Notion's collaboration

Collaboration basically splits into two buckets: targeted sharing with a small group, and public sharing with everyone. In a cloud-first tool like Notion, both are built right in.

In Obsidian, I bridge this with Feishu (Lark). When collaborating with a specific team, I sync directly to Feishu Docs through the Feishu CLI. For public sharing, I use a third-party plugin called "Feishu Lark CLI Sync." It's also CLI-based, just more automated: one click publishes to my Feishu Docs, and from there I can share it publicly.

That said, for anything I genuinely want to share thoughtfully, I'll still turn it into a blog post, just like the one you're reading right now.

### One more clash: not wanting image files in the file tree

Maybe most people don't mind this, having gotten used to inline images in traditional note apps. In Obsidian, though, images you drop into a note show up as files right inside the folder tree, which drives me a little crazy.

I fixed this with the "Hide Folders" plugin. First, in Obsidian's settings, I configured images to go into a specific subfolder inside each note's folder across the board, then set the plugin to hide those subfolders automatically.

## Making Obsidian your own

The most fun part of Obsidian is deep customization. Here's my own mod list, just for reference.

Before the list, there's one thing you should definitely do first: turn on Obsidian's CLI (I've mentioned it plenty of times already), mainly so AI can smoothly take the wheel.

![Obsidian CLI](/images/posts/switch-back-to-obsidian-for-ai/obsidian-cli.webp)

Starting with plugins. If any of these sound useful, you can search and install them straight from the official plugin directory.

- "Claudian": I've brought this up several times already, and it's probably the most essential one. It lets you easily run Notion AI-style workflows right inside Obsidian, revising proposals, polishing writing, or even reorganizing your content structure.
- "Clear Unused Images": cleans up orphaned images in one click. In traditional note apps, images are tied to notes, so deleting a note deletes its images too. In Obsidian they're decoupled, so you need to sweep them up every once in a while.
- "Image Converter": I originally installed it just to resize images, then unexpectedly fell in love with a built-in feature. Every image you add to a note, whether pasted or dragged in, gets compressed automatically, saving a ton of space.
- "Sidebar Expand on Hover": turns the sidebar into a hover-to-expand overlay, avoiding the default behavior where opening the sidebar squishes your main text.

Next up, CSS snippets. The laziest way to do this is to turn on Obsidian's CLI and let AI write them for you.

- "Scrollable Tables": Obsidian's default tables are rough to read; once there's a bit of content, everything gets crammed together. I styled mine like Feishu Docs, so wide tables scroll horizontally.
- "Custom Line Height & Paragraph Spacing": this part is a bit of a dark art, honestly. I just like a cleaner visual hierarchy so I can scan the structure at a glance, so I tuned both line height and paragraph spacing.
- "Heading Size Adjustments": a lot of themes make headings way too big and jarring. I tried quite a few and wasn't happy with any of them, so I just had AI override the theme's built-in styles to match what I wanted.

Also, don't forget to wire up the bridge between your AI tools and Obsidian. Once CLI is enabled, just install the official Skills: [https://github.com/kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)

## Final thoughts

Even though I just recommended a bunch of plugins, if I'm being honest, fewer plugins is always better. Mainly if you want a setup that stays stable for the long haul. Too many plugins make things flaky, drain your energy, and easily slow Obsidian down.

Also, there's no such thing as a perfect tool. Pick whatever fits you best, and don't force yourself to switch just because someone else swears by it. Obsidian has plenty of flaws of its own, like a rough-around-the-edges interface and a steeper learning curve.
