---
title: "Adults Keep Diaries Too: I Built a Diary Plugin for Obsidian"
date: 2026-08-06T20:00:00+08:00
draft: false
description: "Spark Memo: save thoughts and diary entries straight into Obsidian's Daily Notes, complete with photo timestamps, locations, and a footprint map."
tags: ["Tech & Tinkering", "Building Log"]
author: "Joe"
---

I built a plugin for Obsidian called [Spark Memo](https://community.obsidian.md/plugins/spark-memo) to jot down thoughts and keep a diary, and it works on both desktop and mobile. Every entry goes straight into your Daily Notes, plays nicely with the rest of your Obsidian vault, and keeps all your data firmly in your own hands.

When it comes to journaling, my own habit is to snap a photo first and fill in the words later. If I'm too busy to write in the moment, taking a picture holds the spot for me, so I can come back a few days later without forgetting what happened. That's where Spark Memo came from: when you attach a photo, it automatically reads the timestamp and location from the image, letting you anchor the note back to that exact time and place.

<img src="/images/posts/spark-memo-obsidian-diary-plugin/memo-photo-meta.webp" alt="Automatically reading the timestamp and location metadata when adding a photo" style="width: 443px; max-width: 100%; margin: 1rem auto;" />

On top of that, every thought with location data comes together on a footprint map. Here's what my 2,733 memos look like spread out across the map.

<img src="/images/posts/spark-memo-obsidian-diary-plugin/footprint-map.webp" alt="Footprint map" style="width: 441px; max-width: 100%; margin: 1rem auto;" />

If you keep up the habit, you can also track your daily progress on a heatmap.

<img src="/images/posts/spark-memo-obsidian-diary-plugin/heatmap.webp" alt="Journaling heatmap" style="width: 444px; max-width: 100%; margin: 1rem auto;" />

## Why did I build it?

Sigh... honestly, I built this plugin so I could stop building it.

As a PM who has spent years designing productivity tools, once I got into Vibe Coding, I found it really hard to resist using this new AI "superpower" to customize the tools I use every day, like note apps, Pomodoro timers, and so on. Earlier this year, I even spent months building a full cross-platform note app for iOS and Mac, synced over iCloud, and iterated on it for three months. In the end, though, I chose to leave it sitting quietly in my code repo. Below is a screenshot of its cross-device sync working half a year ago, kept as a little souvenir. At least its name and core idea lived on.

![Cross-device sync working half a year ago](/images/posts/spark-memo-obsidian-diary-plugin/old-note-app.webp)

This time was the same. I really wanted to scratch this quick-capture itch, even though I knew the return on effort was tiny. And I didn't want to make another half-baked toy. The world already has more than enough of those.

At the end of the day, building software has gotten much easier, but anything that stores personal data still demands some responsibility. It takes time to polish and ongoing effort to maintain, and even if I stop working on it someday, users' data still needs to be safe and accessible. More power has to come with more responsibility.

Looked at that way, an Obsidian plugin was pretty much the obvious choice.

The development cost is low. I forked an existing open-source plugin and built on top of it (credited in the [repo](https://github.com/houjoe0829/sparkmemo)), so most of the work was just spending time polishing the details. The data format is completely open, based entirely on Markdown in Obsidian's Daily Notes. Even if I stop maintaining the code someday, your Markdown files remain readable and writable. Plus, Obsidian itself is already rock-solid, a mature foundation to build on.

After getting started, I shipped an initial version of Spark Memo back in June, and today version 0.2.0 is finally out. To me, this already feels close to the final form I had in mind, now that you can browse every geotagged memo right on the map.

Going back to what I said at the start: finishing Spark Memo actually gave me peace of mind. Now I can free up time to build other things I find more interesting, instead of staying trapped in the "build my own note app" dream.

Still, I'm going to keep using it myself, so I'll keep iterating on it too.

## Why build it as an Obsidian plugin?

If I had to sum it up in one sentence, it's the appeal of having all your data in one place while still owning every bit of it. Ever since Notion went into full-on manic update mode, I started going back to the simplest setup possible for taking notes: plain Markdown files and folders.

Making it a plugin brings a few natural perks. First, it plugs right into Obsidian's existing notes and tags, and bidirectional links work out of the box. When I'm jotting down thoughts in the sidebar, I constantly `@` existing notes.

Second, it rides on Obsidian's infrastructure, with Obsidian CLI at the core, giving you native integration with all kinds of AI agents.

Even better, because the data is plain Markdown and the code is open source, you can simply have your AI agent read through it and convert diary entries scattered across other apps into Spark Memo's format.

That was actually one of my main reasons for migrating out of Day One. I've been a Day One user for over ten years, and it's hands-down my favorite diary app, no contest. But nowadays it's turned into a data silo. Sure, it technically supports AI access, but the efficiency is painfully low.

One tip if you do migrate: test a small batch first and make sure everything looks right before doing a bulk import, otherwise it's way too easy to end up with a pile of messy data.

Once everything is in one place, whenever I sit down to write my weekly plan, I first have AI read my Spark Memo entries from the past week. The diary records what actually happened, while the weekly plan records what I meant to do. Put the two side by side, and it's immediately clear what got done and what slipped through the cracks. Then AI combines that with my annual plan in Obsidian and drafts suggestions for the coming week.

## A whole new world

Installing the plugin is straightforward: just search for Spark Memo in Obsidian's Community Plugins, or visit https://community.obsidian.md/plugins/spark-memo.

Installing it is only one way to use it, though. If you like tinkering with code yourself, you can totally fork [my repo](https://github.com/houjoe0829/sparkmemo) and tweak it however you like.

Actually, this storage pattern is a pretty handy playbook to borrow. As long as an app has its own data, you can easily bring it into Obsidian and maintain it as a plugin.

I've already moved a few tools I used to self-host on my NAS over to Obsidian, like my Pomodoro timer. It's strictly for my own use, never published. Once it's inside Obsidian, it automatically inherits all the same perks: it interacts with my existing notes, AI can read it, and all the data stays as local Markdown files.

Here's my Pomodoro tool, Flow, which used to run in Docker on my NAS.

<img src="/images/posts/spark-memo-obsidian-diary-plugin/flow-1.webp" alt="Pomodoro tool Flow" style="width: 444px; max-width: 100%; margin: 1rem auto;" />

<img src="/images/posts/spark-memo-obsidian-diary-plugin/flow-2.webp" alt="Flow statistics screen" style="width: 445px; max-width: 100%; margin: 1rem auto;" />

Two interesting things come out of this.

First, ideas that aren't big enough to be standalone products can start out in the simplest possible form, running right on top of your own content and growing slowly. Who knows, they might turn into a pleasant surprise down the road, just like my [Roam FM](https://roamfm.app/).

Second, with plugins and CSS snippets, aside from Obsidian's core app access and underlying data views, I've pretty much customized everything myself: how notes render, how AI integrates, how interface tabs behave...

So this setup is a dream for people who love to tinker. With AI, Obsidian CLI, a massive plugin ecosystem, and CSS in the mix, there's almost no ceiling to what you can play with. Honestly, tinkering with it is already half the fun.
