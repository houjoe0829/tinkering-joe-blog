---
author: "Joe"
date: 2026-12-23T21:51:00+08:00
description: "Once AI helps us cross the format barrier, our files don't have to be held hostage by closed apps anymore. Separate storage, display, and collaboration, and plain local folders turn out to be the best container."
draft: false
tags: ["AI", "Random Ideas", "Tech & Tinkering"]
title: "With AI, I moved everything back into plain folders"
---

Software used to hold our content hostage.

Look at the classic Office suite and you'll see what I mean: text had to go into Word, tables had to go into Excel, and every app had its own closed format. Inside a Word document, you had to play by whatever shapes it supported. Even dropping in a regular attachment wasn't straightforward.

Cloud productivity tools like Notion took it even further, taking over how files are stored too. You have to adapt completely to Notion's rules and cram all kinds of data into its "pages." Even a Database is basically just a collection of "pages." The moment you run into a format Notion doesn't support, storing or accessing it becomes a hassle.

## No need to fear files and code anymore

Regular people used to depend on apps because handling different file formats directly was hard. Now, with AI, we can hand creation, editing, and processing over to agents, letting our content and data live in whatever form suits them best.

Markdown is for notes, or plain TXT if that's what you prefer.

CSV is for data, or SQLite if you want something more serious.

HTML and SVG work for visual expression: prototypes, mockups, diagrams, and so on.

Task management lives in JSON.

You can even use Three.js, which has been getting a lot of attention lately, to render 3D objects, and none of us need to understand how it works under the hood.

For example, I recently built a [small plugin](https://community.obsidian.md/plugins/gameeer) that automatically syncs my gaming history. It has JSON files, images, scripts... plenty of files I don't even understand, all sitting together in a single folder, and I just hand it over to render. In the past, I would've agonized over whether to track games in a spreadsheet or create a separate note for each title. Now I skip that debate completely, go straight for the result I actually want, and have scripts handle the auto-sync.

<a href="/images/posts/back-to-plain-folders-with-ai/gameeer-game-library.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/back-to-plain-folders-with-ai/gameeer-game-library.webp" alt="My game library" style="width: 1228px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>My game library</em>
</div>

## Folders are the simplest container

Once data returns to its raw form, whether it's notes, code, spreadsheets, images, or web pages, a folder takes them all as they are. There's no more practical way to manage them.

And once you treat your whole workspace the way programmers treat a code repository, dropping it straight into an ordinary folder instead of relying on some app's backend database, the only thing we really need left is sync. Looked at that way, cloud drive storage is the real foundation, and everything comes full circle back to the computer's plainest file system.

These days, when I work on a project, the whole project is just a subfolder. The plan is a Markdown file that links directly to local images and attachments. Sitting in that same folder are the related data sources and design mockups built in HTML. Everything stays together in its native format. Once cloud sync finishes, I open it on another device and it's all still intact.

<a href="/images/posts/back-to-plain-folders-with-ai/folder-structure.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/back-to-plain-folders-with-ai/folder-structure.webp" alt="Local folder structure" style="width: 322px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

I used to go back and forth on whether to organize content with a Wiki-style page tree or with nested folders. Only after using both for a long time did it click: a page tree is built for humans to browse, while folders are built for data and AI. The only reason I couldn't decide was that I was used to making storage bend to the reading interface. Once you separate storage from display, the answer becomes pretty obvious.

Day to day, I can just browse directly in the folder. When I actually want a better reading or interactive experience, I just let AI read the data inside and generate a handy interface.

## Separate thinking from collaboration

Whenever the topic of moving files back to local storage comes up, people almost always ask the same question: what about collaboration? My approach is simple: I don't give up on collaboration, I just stop letting it tie down the thinking process.

The thinking process is just local data. Keeping ownership of it in local files actually frees you up to think more openly.

Real-time online docs quietly eat away at that freedom. From the very first line you type, you're in a state where someone else could see it at any moment, so you subconsciously stay on edge, trying to look put-together. Real thinking usually takes rounds of messy back-and-forth on your own machine. Besides, how often do you actually need live multiplayer editing anyway?

Now I'm much more comfortable handling collaboration through "publishing," just like Git in software development.

The beauty of Git is that it cleanly separates the drafting mess from the finished deliverable. Programmers figured this out a long time ago: your local workspace can be a total mess, you can fail ten times over and tear everything down, and nobody has to watch. Once it actually works and you have something solid to show, you commit and publish. In the AI era, technical or not, I really recommend learning Git. It's probably one of the most useful things you can pick up.

And when you do need to collaborate, you can still jump back to Notion or Google Docs and push only the final version you want to share with one click. Or turn an HTML file into a quick temporary web page, so collaborators don't need to touch the source files at all; they just open a browser.

## Back to folders

Once thinking, display, and collaboration are completely separated, software can no longer hold us hostage.

Files handle storage, AI handles creation and processing, and tools like Obsidian step back into being just a handy window, one I can swap out anytime. Everything I've built up lives right there in this plain local folder.

And this is my folder right now: 11,998 files, 2.38 GB in total.

<a href="/images/posts/back-to-plain-folders-with-ai/mindcraft-folder-stats.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/back-to-plain-folders-with-ai/mindcraft-folder-stats.webp" alt="MindCraft folder file count and size" style="width: 325px; max-width: 100%; margin: 1rem auto; display: block;" /></a>
