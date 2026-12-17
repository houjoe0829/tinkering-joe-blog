---
author: "Joe"
date: 2026-02-28T20:11:27+08:00
description: "The tide really is going out, but a receding tide doesn't mean the ocean is gone. Software won't die. What's dying is a certain way of building software, and a certain logic of making money from it."
draft: false
tags: ["AI", "Random Ideas", "Work Reflections"]
title: "Will Software Die?"
---

Lately, it feels a bit like Qingming Festival (China's tomb-sweeping day for mourning the dead). Every few days, someone jumps out declaring that designers are dead, product managers are dead, frontend engineers are dead, or that SaaS is over and software itself is going extinct.

This wave of anxiety rolls around every so often. I agree that AI is shaking up a lot of jobs, but this kind of all-or-nothing hype gets tiring. It's like watching the tide go out and immediately declaring that the ocean is about to disappear.

Let's not reduce ourselves to binary creatures...

The tide really is going out. The impact of Agents and AI Coding on software is very real. I also want to figure out for myself: once the water recedes, what's actually disappearing or getting replaced, and what's simply surviving in a different form?

## Software is being deconstructed

The needs are still the same needs, but software no longer has to take the shape we're used to.

At the lightest end are scripts. They don't even need an interface or packaging, just a chunk of logic that runs. Writing scripts used to be an engineer's job. Now AI can spin up disposable scripts on the spot, which makes single-purpose little tools very easy to pull apart.

One layer up are Skills, which feel more like standardized packages of a specific professional capability. Reviewing code for security vulnerabilities used to require dedicated tools and people who knew what they were doing. Now that capability can be wrapped into a Skill that an LLM calls directly while generating code.

Deconstruction has another path too: Agents.

There are two directions here. One is native: products built as Agents from day one, with memory, goals, and proactive execution, not attached to any traditional software shell, like Claude Code living right inside the terminal.

The other is evolutionary: existing software steadily absorbing model capabilities and shifting from passive responses to active coordination, like Notion's ongoing evolution. Sales teams used to manually update customer follow-ups on a schedule. Give it a little time, and an Agent can continuously read CRM data and push alerts whenever a lead shows unusual movement, without anyone having to ask. None of this is far-fetched; you can already build it.

Whether native or evolutionary, both paths push toward the same question: does the closed product shell around software still need to exist?

## Code has gotten cheap

This is probably the most direct shockwave from AI Coding.

For a while, I hadn't quite sorted out what AI-generated code actually has to do with "the death of software." The cost of writing code drops. Okay, and then what?

Once I thought it through, I realized it isn't changing whether software exists. It's changing the act of writing software itself.

Before AI, writing code was a construction project: you needed a team, a toolchain, and a process. Now it's closer to expressing intent. You spell out the logic and boundaries clearly, and code is just the byproduct. When you can write requirements with enough precision, natural language itself becomes the highest-level programming language.

Cheaper code production hits the software market from both ends, reshaping both demand and supply. If the cost of coding a single-point tool approaches zero, SaaS products relying purely on feature moats lose their pricing power.

The way we used to use software was like buying furniture: you pick one piece, put it in your home, and use it for years. Now, some needs feel more like ordering takeout: you have a weird batch of data today, spend ten minutes generating a small tool, get it done, and toss it. When I compress images locally now, I just describe what I want in one sentence, and Claude Code runs the right script and renames the files automatically.

The supply side is shifting too. A specialized tool for a niche profession, or "personal software" tailored to one person's exact workflow, used to have an audience too small to support a team, so nobody bothered building it. Today a solo developer can put it together in a few days and keep iterating on it. Maybe, for the first time, needs that were long ignored for being "not big enough" finally have a chance to be served properly.

## Which software will disappear first?

Here's a hot take: the easier something is to describe accurately in natural language, the easier it is for AI to replace.

So the first category that comes to mind is tools whose core value is simply "helping you complete one specific action," like format conversion, screenshot annotation, or file compression. These days, a short prompt plus a few lines of throwaway code can handle all of that. They aren't disappearing just because something replaced them. It's because the problems they solve were explicit knowledge to begin with.

Another category is just as easy to wash away: software that holds nothing uniquely yours. Once you're done, you can swap it out with almost zero switching cost. That doesn't mean these tools are simple. Some are quite complex, but complexity by itself is no longer a moat. As AI coding keeps improving, the cost of cloning a feature set will only drop. Without accumulated user data or built-up relationships, software like this will eventually get swept aside by cheaper alternatives. Meanwhile, the things that accumulate the more you use them, your records, history, and relationships, only get harder to leave behind.

Follow that thread of "relationships" one step further, and the third category ripe for a shakeout is software with no network effect. If a tool has no collaboration, no community, and no multi-user interaction, it's basically a single-player app. With no connections between users, there's neither a reason to stay nor an incentive to bring anyone else in. Once AI can clone those features cheaply, standalone tools without social stickiness are naturally the easiest targets for disposable replacements.

Flip the question around, though: what kind of work is hardest for AI to replace?

Probably the kind where even practitioners themselves can't clearly explain how they make their calls. Assisting doctors with diagnoses (though I hear even that one's looking shaky), helping lawyers untangle a case, supporting designers as they shape a certain feel through countless tiny decisions: all of these are packed with tacit knowledge that can't be unpacked in a prompt or two.

There's another type too, not hard to explain, just impossible to finish explaining. Filing taxes looks rule-based on paper, yet tax laws change every year, local rules vary everywhere, and there's a huge gray area of policy interpretation. The moat for software like this isn't feature complexity. It's that the underlying knowledge keeps shifting and depends heavily on context, where a tiny slip leads to real mistakes.

## Tools and products are two different things

People have been confusing tools and products for a long time.

They're completely different things, though. A tool solves the problem right in front of you, and you toss it when you're done. A product is more like a long-term companion that evolves alongside user needs, markets, and technology. Over time, it builds up things you can't just pack up and take elsewhere:

- Formed habits: interaction by interaction, the product weaves itself deeper into how you work.
- Accumulated assets: reputation, community, service, and the trust earned in specific situations.

Even if someone copies every line of the underlying code, none of that comes with it.

That's why I keep repeating lately: a demo is a demo, and a product is a product.

AI Coding really has lowered the cost of going from zero to something that runs, which makes it dangerously easy to think building a product is simple now, like you can just ship a demo and call it a day. Push that timeline forward a bit, though, and all the real challenges sit further down the road:

- By the Nth iteration, can the system still stay understandable?
- Once user scale takes off, can the data and experience still stay consistent?

## After the tide goes out, the ocean is still there

Software won't die. What's dying is a certain way of building software, and a certain logic of making money from it. Products that rely on piling up features for a competitive edge, and tools with no data accumulation, no relationship network, and no tacit judgment, are sooner or later losing their reason to exist. That's not a tragedy. It's just an accelerated shakeout.

What will actually survive are the things that keep growing as you use them, getting harder to leave and harder to copy over time. They might not be called "software," and they might not look like what we're used to. Still, the problems they solve are real, what they accumulate is unique, and the workflows they sit inside run deep.
