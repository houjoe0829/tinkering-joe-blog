---
author: "Joe"
date: 2026-11-02T12:11:46+08:00
description: "After my Claude account was suspended, I rebuilt my AI workflow so my personal knowledge and setup could live independently of any single model."
draft: false
tags: ["AI", "Tech & Tinkering"]
title: "After Getting Banned by Claude, I Started Rebuilding My Workflow"
---

Quite a few people have had their Claude accounts suspended lately, including me.

<img src="/images/posts/claude-ban-rebuilding-my-workflow/claude-account-suspension.webp" alt="Claude account suspension notice" style="width: 591px; max-width: 100%; margin: 1rem auto;" />

I don't really want to get into those almost superstitious anti-ban tricks here. Half of them feel like guesswork, and most of it comes down to luck anyway.

Still, the ban forced me to face something. Almost all of my workflows were built straight on top of Claude, or more precisely Claude Code CLI. When the account was cut off without warning, I actually had a mild case of withdrawal and couldn't focus on work for days.

Once I sat down and thought it through, though, the problem wasn't nearly as bad as it felt. My setup was already a custom-built agent. Even though the backend only talked to Claude Code at first, I could always change it. Originally, this agent was more like a custom mod for Claude Code sitting inside Obsidian, so I could pull in my local notes and files as context for my own quirks and needs. This time, I went ahead and wired in OpenCode, DeepSeek, Cursor, and Codex all at once, upgrading it into a switchable model foundation with plenty of options.

<img src="/images/posts/claude-ban-rebuilding-my-workflow/agent-model-providers.webp" alt="Model provider settings supported by the agent" style="width: 664px; max-width: 100%; margin: 1rem auto;" />

What I really wanted, however, wasn't just plugging in a few more LLMs. I wanted to gradually decouple my own accumulated assets from any single model: my memory, how I pull context, my skills, general rules and constraints, and past conversations. All of that was built up bit by bit through daily use. I want it to stay independent of the model, so whenever I switch providers in the future, I can pick right back up instead of starting from scratch or training a new habit all over again.

From how it feels in practice right now, I'm basically back to where I was before, and I no longer have to worry about one or two providers going down and halting my ability to ship work.

## Everyday AI chat feels pretty much the same

I barely use standalone chat-only AI apps anymore. Lots of products like splitting chatting, coding, and working into separate entry points, whereas I just route everything through my agent. The replies are a bit slower, sure, but the quality is higher. Plus, cutting down on pointless choices brings its own little relief, since I'm tired of making decisions that don't really matter. To me, chatting and getting work done don't need a hard wall between them. Sometimes a casual chat turns straight into doing the work, and talking an idea through before jumping in is a pretty good habit anyway.

## Coding still has a bit of a gap

Claude really is more effortless here.

Whether I'm tinkering with my own tools or shipping a product, I don't know how to code myself, and previously I relied entirely on Claude to turn those ideas into working software. Comparing them side by side, Codex isn't far behind at all; it just takes a few more back-and-forth turns and a bit more time. And if I ever genuinely get stuck, I can still call in Claude via Cursor as backup. Conveniently, Grok bot worked so well recently that I ended up signing up for Cursor's lowest starter tier anyway.

## The hardest part is design.

Even though I'm only a PM, my deliverables often involve design, sometimes interactive prototypes and sometimes the final design output itself. Even when something will eventually be coded, I'd much rather iterate on a prototype first. Tweaking directly in code is slow and expensive; trying a few rounds in a prototype first saves both tokens and time.

Before this, I leaned heavily on Claude Design for that kind of work: let it produce a first pass, then move it into a dedicated prototype repo to polish. This time, I chose to rebuild. Starting from the open-source alternative [Open Design](https://open-design.ai/), I put together a design tool that can plug into different AI providers, which even cut out the extra step of moving things into a separate prototype repo. Don't worry, this isn't a pitch; I have no plans to release this tool publicly for now.

During the rebuild, I deleted more than half of Open Design's features right off the bat. There was just too much stuff I never used. Then I reworked what remained: memory, harness, artifact rendering, and data backup. That process finally let me test an idea I'd had from the start: if you want to replace Claude Design, reference examples matter most, especially when you're working with models whose design taste isn't great.

In other words, I tried folding an AI version of "Eagle" (a visual asset manager) straight into the design workflow: use AI to collect references, organize them, and pull them in whenever needed.

I didn't even turn this local design workbench into a standalone desktop app. I just wrapped it in a tiny Obsidian plugin that launches and opens the local web app in a tab with one click, letting me iterate on it while I use it.

<img src="/images/posts/claude-ban-rebuilding-my-workflow/local-design-workbench.webp" alt="Home screen of the local design workbench" style="width: 1424px; max-width: 100%; margin: 1rem auto;" />

Now I've picked up a new quiet worry. AI feedback is getting so fast that it's easy to slip into a TikTok-style coding loop, feeling the itch to tweak just one more thing anytime, anywhere.

I'm also trying to cut down on building my own tools. After all, a tool isn't done the moment you finish writing it. Even without a backend server, the runtime environment still shifts, so there's always some "after-sales maintenance" down the road. The more homegrown tools you have, the more time and tokens they quietly eat up.

Still, rebuilding this workflow was fun. I still believe building an agent is the best way to understand what an agent actually is.
