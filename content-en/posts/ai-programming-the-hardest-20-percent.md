---
author: "Joe"
date: 2025-02-22T21:51:01+08:00
description: "Exploring the hardest 20% of AI coding: how to polish a rough shell into a real product, the key challenges along the way, and where things might go next."
draft: false
tags: ["AI", "Tech & Tinkering", "Work Reflections", "Vibe Coding"]
title: "The Hardest 20% of AI Coding: Fine-Grained Editing"
---


The 80/20 rule applies to AI coding too.

> Out of all the variables, only 20% truly matter, even though the remaining 80% make up the bulk of it.

Lately, it feels like a new AI app-building tool pops up on Product Hunt almost every single day. I've already spent dozens of dollars on Cursor, so I went straight over to try Bolt.new, the biggest name of the bunch. Being short on patience, I gave it a pretty half-hearted prompt asking for a note-taking app. The result? A blank page...

I'd love to say that expecting AI to spit out something usable right away is basically like buying a lottery ticket, where clearer prompts just improve your odds. Honestly, though, that bias isn't coming from Bolt. It's coming from using AI heavily every day to polish writing, maintain my website, tweak browser extensions, build automation scripts, and yes, actually build a little toy note-taking app of my own...

Most of the AI tools we see today are chat-based. That makes sense: chat has an almost zero barrier to entry. If you can talk or type, you can use it, and that's the most meaningful part of it.

When we chat with AI using vague natural-language prompts to build an app, maybe it even gets you 80% of the way there like all those hyped-up numbers claim (which I kind of doubt). It breaks down the wall between "can" and "can't," and saves a ton of time. To some extent, that's the moment you think, "Hey, I've got this." But all you've really built is a bare concrete shell. The real challenge is turning that rough shell into a polished product. That last 20% tests two things: how well a tool handles fine-grained edits, and how well the person giving instructions keeps up with how the whole thing actually works.

On top of that, complexity is unavoidable. It can come from the product requirements themselves, or creep in as the project iterates, like when you add new features or maintain existing code. Once that complexity kicks in, that initial 80% matters even less.

Getting back to the core question: what actually changed when we moved from pure coding to AI coding?

Before AI coding, all fine-grained control happened through code. Now the medium has simply shifted to a mouse (or finger) and natural language. The underlying requirements are still the same: the tool needs interaction design that gives you the same pinpoint control as code, and the person prompting it needs enough understanding of the project to give clear, reasonable instructions. And everything we used to design around code-centric product building now has to be rethought around AI-centric product building.

There are a lot of interesting angles here, and even real opportunities.

## Precise visual manipulation

Recently, I tried using Cursor to tweak my blog's CSS layout, and I ended up feeling like a homeowner holding a blueprint who doesn't speak the contractor's language. I could clearly see the webpage AI generated, yet I had no idea how to tell it, "Make the left sidebar a bit narrower, but don't squish the avatar."

To make fine-grained editing work, we have to step outside the chat box and handle most adjustments through direct visual interaction. Right now in Cursor, if I want AI to move several elements, the first hurdle is simply: what do I even call them? My workaround is to ask AI to name those elements first so we share a vocabulary, and only then describe what I want. Even that isn't foolproof. Differences in language, habits, or technical jargon still get in the way. Skip that "naming" step, and AI will easily edit the wrong thing.

Sure, you can take screenshots and talk over them. But that feels like two people who don't speak the same language relying on an interpreter. Looks nice in theory, clunky in practice. What we actually need is to cut out the middleman and annotate directly on the live result for true WYSIWYG editing.

Lately, AI app builders like Lovable and Bolt have started experimenting with visual code editing, letting you click and edit elements directly, a bit like Figma. Still, figuring out how to tie selections and instructions together cleanly takes a lot more design work, especially when it comes to creating and iterating through multiple rounds of revisions the way you would in Figma.

![Visual editing interface in an AI app builder](/images/posts/ai-programming-the-hardest-20-percent/visual-editing-interface.webp)

## Multimodal communication: turning any asset into an AI prompt

Another challenge I ran into recently: how do you get AI to accurately understand a Figma design and build out the foundation? Right now, there are three main paths people are exploring.

The first is generating code directly from the design file. Plenty of tools have tried this, and most top out around 80% accuracy. The second is translating the design into natural-language instructions. There aren't enough real-world test cases yet, but the potential is promising. The third bets on future AI models being able to read design file formats natively.

I lean toward the second approach, because it fits much better into existing AI workflows: you can take advantage of conversation context, pair it with specific instructions during development, and refine things visually afterward. Even better, the same idea extends to PRDs, interaction specs, reference websites, motion-design videos, and other supporting materials, though each type of input will need its own dedicated parser.

It's also worth noting that in current tools like Cursor, a lot of chat interactions still lack the intuition of a real conversation. Even for something as simple as "please insert this image at the end of the article," you still have to manually drop the file into the right folder in the repo and point AI to the file path. That kind of friction still has a long way to go.

## Bidirectional natural language generation

At the end of the day, programming code isn't something machines understand directly either. It still has to go through a compiler or interpreter. If people using AI coding rely mainly on natural language to operate, then code files don't need to hog 70% of the screen anymore. Everything could be surfaced in natural language instead. That would make AI's work far easier to review, from code changes and logs to diffs.

In code reviews, describing changes in natural language lets non-technical folks participate. In error-log analysis, explaining what went wrong in plain language lets ordinary users actually understand it. Chrome recently rolled out something like this, using natural language to explain what's happening in the console logs.

![Diagram showing the evolution of programming language workflows](/images/posts/ai-programming-the-hardest-20-percent/programming-language-evolution.webp)

The old workflow: Programming Language → Machine Language
The current workflow: Natural Language → Programming Language → Machine Language
The future workflow might be: Natural Language ←→ Programming Language → Machine Language

## Robust fine-grained editing

Writing code is a bit like writing a book. Because of AI's context limits, you have to break it into small modules and write it chapter by chapter rather than all at once. Unlike a book, though, the logic in code is tightly coupled. Every edit can trigger a chain reaction and introduce bugs you never saw coming.

AI's black-box generation makes editing even more unpredictable. You often end up playing whack-a-mole, fixing one side only to break the other. Recently I watched a YouTuber share a testing approach built around PDCA (Plan, Do, Check, Act), which got me much more hopeful about automated testing.

To keep a codebase healthy as it grows, we need more automated tests covering everything that already works. That way, each change stays on solid ground and existing features don't quietly fall apart. Just like Amap (China's go-to navigation app) likes to say: traffic may be heavy, but you're still on the best route.

Just like in the "bidirectional natural language" idea above, writing, running, checking, and reading automated tests in AI coding shouldn't look like the traditional process. Presenting all of it in natural language ensures even a total tech beginner can understand and run every step.

One problem I still haven't cracked, though, is how to get AI to actually verify its own work and self-correct. It feels like they're always just putting on an act of being "right," which is honestly frustrating.

## Missing ongoing onboarding for beginners

Working with AI right now feels a lot like Level 3 autonomous driving: you still have to stay alert and be ready to take the wheel.

Going back to that hardest 20%, AI execution still depends on human direction. As code keeps piling up, if your understanding of how the system works stalls out, you'll eventually have no idea how to iterate properly. It's like being a company's CEO: you don't need to care about every line of code, but you do need a clear grasp of how the product works so you can make smart calls on direction.

That puts a responsibility on AI to guide the user. It shouldn't just modify the code; it should help the user keep a firm grip on how the project is put together.

To be fair, AI is already great at tearing down knowledge barriers. Now, beyond taking away the burden of memorizing syntax, it should weave small bits of guidance into everyday tasks, gradually deepening the user's understanding of the project based on their current skill level. Think of a car navigation system: when a brand-new driver first hits the road, it gives detailed, almost chatty prompts. Once you get comfortable, you can switch it to normal mode, or even minimal mode.

These days, before every code change, I ask AI to review my plan and explain what it's about to modify based on the current codebase so I can follow along. Once it's done, I have it output a changelog listing what changed. I also manually update the README at the start of a project and after any major shift. A README isn't just a manual for the repo; it's also a map for navigating the code. Still, that shouldn't depend entirely on the user updating it by hand.

## Human-AI collaboration: an ongoing journey

Even with all these rough edges, I'm still grateful for the shift AI has brought. It lets someone like me, with zero coding background, step into the world of building software. Until AI can truly take over completely, I'll treat it for what it is: an assistant that makes mistakes, not a magic wand.

At this point, I can calmly face an AI that apologizes to me dozens of times a day. Alright, let's adjust the strategy and try again. Damn it.

> By the way, I wrote the first draft of this post in Obsidian, then opened it directly in Cursor to let AI review it and suggest edits. After revising based on its feedback, I polished the final version right inside Cursor. I strongly recommend this combo. See [The Best Local AI Note-Taking Setup: Obsidian + Cursor](/en/posts/best-local-ai-note-taking-tools) for more.

![Diagram of the writing workflow for this post](/images/posts/ai-programming-the-hardest-20-percent/writing-process.webp)
