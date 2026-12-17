---
title: "The Best Local AI Note-Taking Setup: Obsidian + Cursor"
date: 2025-02-18T23:14:46+08:00
draft: false
description: "How to pair Obsidian with Cursor for a truly local-first AI note-taking workflow."
tags: ["Tech & Tinkering", "AI"]
author: "Joe"
---

I saw [Guizang](https://x.com/op7418/status/1891827233423012308) (a well-known Chinese AI creator) mention this on Twitter, and it really matches how I've been feeling lately.

![Twitter screenshot](/images/posts/best-local-ai-note-taking-tools/twitter-screenshot.webp)

Aside from moving my personal blog from Notion to my own site houjoe.me recently, I also migrated my daily notes from Notion to Obsidian. The main reason is simple: after spending so much time with AI coding tools like Cursor, the positive feedback loop of coding with AI made me want the same thing for note-taking.

In fact, most code repositories already have one giant "note" inside them: README.md. You can think of it as a Markdown cheat sheet that helps people get up to speed with the repo.

On top of that, to help AI understand requirements accurately and thoroughly, I recently created a Docs folder right inside the repository of another experimental product and stored the PRD there as Markdown files. That made it way more pleasant to let AI handle the fine-grained work.

## Why Obsidian?

As I mentioned above, code editors natively understand Markdown files. In theory, Logseq also stores notes in Markdown, so it could work too, except it adds a lot of extra formatting syntax. After comparing the two, Obsidian's Markdown is much closer to what you normally see in codebases.

## How to use Cursor and Obsidian together

When you use Obsidian, you get a Vault folder, basically a database folder where all your notes live as Markdown files. All you have to do is open that folder in Cursor (or any other AI coding tool), and you're ready to go.

Don't forget, ByteDance's AI coding tool Trae is still free, so it's worth giving a try.

## Why an AI IDE?

Take Cursor as an example. Its context referencing blows every note app I've tried out of the water. You can @ a single document, a whole folder, or even past conversations with the AI, and you can choose whether it should answer based on the entire codebase.

If you don't feel like manually @-ing context, its Agent mode can break down a problem on its own and pull in the files it needs. By comparison, the AI features in most note apps feel a bit mechanical: you tell them one thing, and they do just that one thing.

![Cursor context features](/images/posts/best-local-ai-note-taking-tools/cursor-context.webp)

Another big plus is that Cursor edits documents at the inline (sentence) level.

For example, in Notion, when you ask AI to polish several paragraphs at once, it rewrites the whole block. You either accept everything or reject everything. In Cursor, text edits work just like code diffs: it only touches what needs changing, and you can accept or reject each edit one by one. That's what fine-grained editing should actually look like.

## Making the experience even better

IDEs like Cursor were built for code after all, so there's a small learning curve to get comfortable.

### Step 1: get familiar with the editor's interface

You don't need to learn how to code, just get used to the interface. Plus, once you're familiar with it, the barrier to picking up programming later gets a lot lower too.

### Step 2: install a few Markdown extensions

Code editors treat every file like code, so a few extensions go a long way toward improving the writing experience. My top pick here is [Markdown All in One](https://marketplace.cursorapi.com/items?itemName=yzhang.markdown-all-in-one). There are plenty of others too, including ones that make editing Markdown feel more like Word, though I don't recommend those since they get in the way of what the AI can do.

![Markdown extensions](/images/posts/best-local-ai-note-taking-tools/markdown-plugin.webp)

### Step 3: turn off some Markdown syntax linting

If you leave it on, you'll see a bunch of squiggly underlines everywhere, kind of like spellcheck in a document editor, which really kills the mood while writing. That said, if it doesn't bother you, feel free to skip this step. Turning it off is a bit of a hassle since you have to edit a config file, so I just asked the AI to modify the config for me.

### Step 4: don't forget the file extension when creating notes

Unlike regular note apps, creating a new Markdown file in a code editor requires adding the extension, like this: name.md

And just like that, you have a truly local-first AI note-taking setup.
