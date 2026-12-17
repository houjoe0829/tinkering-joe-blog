---
author: "Joe"
date: 2026-10-06T16:23:52+08:00
description: "Over the past six months, I've rebuilt my AI, notes, and everyday utilities around Obsidian, and swapped out a few pieces of everyday gear."
draft: false
tags: ["Tech & Tinkering", "Favorite Finds", "AI"]
title: "What's New in My Toolkit? | 202609"
---

Tinkering with the tools I use every day has always been my favorite pastime. It feels a bit like designing my own life piece by piece: picking things carefully, putting together a setup that just clicks, and retiring or upgrading the old ones, software and hardware alike. I never get tired of it.

To keep some continuity, I keep a dedicated page on my blog listing my entire current setup. I update it from time to time, so whenever someone asks, I can just drop a link. I call it my toolkit. Over the past six months, that list has changed a lot, enough that it deserves a proper write-up. Think of it as submitting a commit for all the changes to the list.

Toolkit page →: https://houjoe.me/posts/current-software-hardware-toolkit/

If I had to sum it up in one line, Obsidian is the backbone of all these changes.

## How I Use AI Has Changed

I barely touch the official desktop apps from any of the AI agent vendors anymore.

Part of it is that I'm getting tired of the feature inflation in today's agent clients. Those ever-growing sidebars make every company's ambition painfully obvious. They keep cramming everything in there, while all I ever use is that tiny chat box. By comparison, terminal-based agents feel like a quiet refuge. Just one conversation at a time. And because they live in the terminal, pretty much anything I can do on my computer, they can do too.

<img src="/images/posts/toolkit-update-september-2026/ai-client-sidebar.webp" alt="The sidebar of a Chinese AI client" style="width: 281px; max-width: 100%; margin: 1rem auto;" />

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>The sidebar of a Chinese AI client</em>
</div>

To be more specific, I'm not using agents directly inside a terminal either. Even with all the Mac terminal apps popping up lately, I still chose to build my own agent on top of their CLIs (like Claude Code CLI, Codex CLI, or Cursor CLI) and put it right inside Obsidian so it can interact smoothly with my notes. The interface is mostly just a clean list of conversations, plus a view showing which chats are tied to a given Obsidian note. Now I can tell at a glance which agent conversations relate to a note, whether the full note was passed in as context, a highlighted snippet was quoted, or the AI actually edited the file.

<img src="/images/posts/toolkit-update-september-2026/craftian-sidebar.webp" alt="My personal agent sidebar inside Obsidian" style="width: 437px; max-width: 100%; margin: 1rem auto;" />

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>My personal agent sidebar inside Obsidian</em>
</div>

Tinkering with an agent is also how you really learn how agents work: handling context, presenting conversations, reinforcing the harness. It's endlessly absorbing. Sometimes I even feel a bit guilty about spending so much time on the "useless" project of building my own agent.

And this tinkering didn't stop at my laptop. I built a mobile companion for my agent, also inside Obsidian, so pulling in context works the exact same way on my phone and computer, and I can even control my computer remotely. This isn't like wiring each device separately to an API. Both ends share the same customized agent and environment, giving me the full-powered AI setup everywhere.

Over time, my phone has actually become a more interesting place to use AI. A lot of ideas take shape while I'm on the road, on the toilet, or lying in bed before sleep, just chatting back and forth with the agent running on my computer. In those spare pockets of time, I can grab an idea from my inbox, unpack it with the agent, and once it's fleshed out enough, save it straight into Obsidian as a note or a memo.

Right now, my AI chats are probably split about 40/60 between phone and computer.

## How I Take Notes Has Changed

I used to juggle a whole stack of note-taking tools: Notion + Day One + Whimsical. Now I've moved everything to Obsidian. Honestly, all I really care about is that folder of plain, universal Markdown files sitting locally on my machine.

That said, I'm keeping my bias: when it comes to getting started, I still strongly advise against Obsidian. It's like an unfinished shell of a house. Even basic cross-device sync takes some fiddling on your own. Yet it's precisely because it's an unfinished shell that you can remodel every inch of it however you want.

For example, Obsidian doesn't support collaboration out of the box, so I built my own publishing workflow. When I need to collaborate, I push a note to Feishu (Lark) in one click to edit and comment together, while keeping the master copy in Obsidian. If I just want to share something, I can publish it to my own NAS, which automatically generates a public webpage where I can even customize the layout.

Journaling is also part of my daily routine, so I built a plugin called [Spark Memo](https://houjoe.me/posts/spark-memo-obsidian-diary-plugin/) to replace Day One, keeping my diary entries inside Obsidian too.

Even diagramming happens right inside my notes now. Drawing flowcharts by hand is pretty much a thing of the past. I have AI generate them in Mermaid, and use ASCII for wireframes. Both can be edited as plain text and rendered directly in Markdown, with no need to open a separate drawing app.

## Hooked on DIYing My Own Little Tools

Beyond AI agents and notes, building small everyday tools has become part of the fun. Some grow slowly on my own machine, a few eventually ship as real products, and most just live inside my Obsidian as plugins.

I dropped classic RSS readers like Reeder and the somewhat controversial Folo, and built my own reader inside Obsidian. It handles RSS feeds and newsletters, and lets me save individual articles to read later. Naturally, all of that content can interact with my custom agent in Obsidian too.

I still love this subscription-based way of reading. I pick what I read, instead of letting an algorithm decide for me.

<img src="/images/posts/toolkit-update-september-2026/rss-reader.webp" alt="Obsidian plugin: RSS reader" style="width: 1041px; max-width: 100%; margin: 1rem auto;" />

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Obsidian plugin: RSS reader</em>
</div>

Aside from reading, there's Flow, a focus timer. As I'm writing these exact words, it's sitting open in my Obsidian sidebar, running a 30-minute session so I can focus on one thing at a time, with the session logs saved right back into Obsidian.

<img src="/images/posts/toolkit-update-september-2026/flow-focus-timer.webp" alt="Obsidian plugin: Flow" style="width: 419px; max-width: 100%; margin: 1rem auto;" />

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Obsidian plugin: Flow</em>
</div>

Outside of Obsidian plugins, I've also shipped a few DIY tools publicly:

- [Roam FM](https://roamfm.app/), a Mac menu bar app that plays radio stations from around the world as background music.
- [Copy URL](https://copyurl.houjoe.me/), a Chrome extension for copying browser links in different formats.
- [OmniAudio](https://omniaudio.info/), a tool that turns articles into a private podcast feed in one click, handy for listening on the go.

## Other Tools

Of course, the updates to my toolkit aren't just about Obsidian, and they aren't just software either.

### The King of Voice Input: Typeless

Every few days on Twitter, some new open-source project or "budget alternative" pops up, yet none of them have come close to knocking Typeless off its throne for me.

Over the past six months, it's logged over 360,000 Chinese characters of voice input for me. That number might not mean much on its own, but it's already more than every blog post I've written over the years combined. Guess I really haven't been writing enough.

Voice input isn't just about getting words down faster, either. With it, plenty of thoughts I used to skip out of pure laziness can now just be spoken aloud. AI is like a massive treasure chest: you have to keep asking questions and following up to dig out more. The clearer you lay out your thinking, opinions, and decision context, the more useful the answers get. The hassle of typing shouldn't get in the way of those interesting, worthwhile exchanges.

That said, writing itself is still the one place I use voice input the least. It's one of the rare moments where I actually need the words to think alongside me.

<img src="/images/posts/toolkit-update-september-2026/typeless-statistics.webp" alt="Typeless input statistics" style="width: 843px; max-width: 100%; margin: 1rem auto;" />

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Typeless input statistics</em>
</div>

### AirPods 5

My first reaction holding them was: wireless earbuds have gotten this tiny?

This is the only product I upgraded on release day this year. They're comfortable to wear, and the noise cancellation is plenty good enough. Later, I sold my first-gen AirPods Max on Xianyu (China's secondhand marketplace). Call quality in noisy environments was genuinely awful, and I didn't end up using them much anyway, though I'll give them credit for seamless switching across Apple devices.

While driving, I switch AirPods to Adaptive Mode. A light touch of noise cancellation lets me stay aware of my surroundings while still getting into a podcast. And now that my car's infotainment system has Doubao (ByteDance's AI assistant) built in, I no longer need to carry that separate pair of Doubao earbuds just to talk to it.

Even more often, though, I use them for meetings. They replaced both my wired earbuds and my AirPods Max. What really surprised me was the microphone quality: on my recent road trip to Yichang, a city in Hubei Province, I took an online meeting right beside a busy, flowing road without a hitch.

One more use case: sleeping. Especially during the day when I'm drowsy and want a quick 15-minute power nap to recharge. I used to put on the AirPods Max; now I just pop in the much lighter AirPods 5, turn on noise cancellation, and I'm good.

That alone made traveling a lot lighter. Over-ear headphones, wired earbuds, Doubao earbuds: three pairs gone in one go.

<img src="/images/posts/toolkit-update-september-2026/airpods.webp" alt="AirPods 5" style="width: 367px; max-width: 100%; margin: 1rem auto;" />

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>AirPods 5</em>
</div>

### Back to Team Sony: PS5 Slim

This isn't technically in my toolkit, but gaming has always been a big part of my life, so I'm throwing in this major hardware switch too.

After two years on a PC + Steam Deck combo, I went back to PlayStation in July. Mostly for the plug-and-play convenience, plus it's just portable enough to take on the road. AAA games look rough on a handheld, and PC gaming takes way too much tinkering. I just don't want to spend my time on that.

On my recent road trip, I brought the PS5 Slim along with a portable monitor, all packed neatly into a dedicated travel case. It takes up roughly the space of one extra laptop backpack in the trunk.

![Travel case: PS5 + controller + discs + portable monitor (not sponsored)](/images/posts/toolkit-update-september-2026/ps5-travel-case.webp)

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Travel case: PS5 + controller + discs + portable monitor (not sponsored)</em>
</div>

![Playing PS5 in a hotel room](/images/posts/toolkit-update-september-2026/ps5-in-hotel.webp)

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Playing PS5 in a hotel room</em>
</div>

### Travel Coffee Tumbler: Black+Blum

Ever since getting back from my road trip in Yunnan, a homemade iced Americano every day has become a habit. And whenever a drinking habit changes, the gear inevitably changes with it, so I went hunting for the right insulated travel tumbler.

Since I only drink iced Americanos, a wide mouth is a must for dropping in ice cubes. For taking it out and about, it also needs to be completely leakproof. And it has to hold at least 600 mL; I didn't want it to be empty after a couple of sips. Turned out, combining those three requirements left surprisingly few options, a bit of an impossible trinity.

In the end, I tracked down this cup from a fairly niche UK brand. My daily routine now is one iced Americano followed by two or three tumblers of ice water, which covers my hydration for the day.

<img src="/images/posts/toolkit-update-september-2026/coffee-travel-cup.webp" alt="Travel coffee tumbler" style="width: 290px; max-width: 100%; margin: 1rem auto;" />

### Xiaomi Magnetic Speaker

I buy speakers almost as often as I buy water cups, mostly because I listen to podcasts all the time.

What won me over here is portability: it's tiny, roughly the size of an egg, and snaps magnetically onto the back of my phone to double as a kickstand. Once it's attached, it becomes part of the phone, so I don't have to keep track of a separate device. Lately I use it most for cycling and hanging around the house. At home, it's mostly for company: eating, brushing my teeth, doing chores. I just snap it onto the back of my phone, it powers on automatically, and I get a nice stretch of podcast time to keep me company.

<img src="/images/posts/toolkit-update-september-2026/xiaomi-magnetic-speaker.webp" alt="Xiaomi Magnetic Speaker" style="width: 497px; max-width: 100%; margin: 1rem auto;" />

That's everything that's changed in my toolkit this time around. Just sharing an occasional update.

And here's an unrelated photo to wrap up: cycling in Zigui, Hubei Province at the end of September, looking out over the Three Gorges Dam. I started drafting this post right when the road trip began, and by the time I finished it, China's National Day holiday was almost over.

![Looking out over the Three Gorges Dam while cycling in Zigui](/images/posts/toolkit-update-september-2026/zigui-cycling.webp)

![Looking out over the Three Gorges Dam](/images/posts/toolkit-update-september-2026/three-gorges-dam.webp)
