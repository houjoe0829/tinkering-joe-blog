---
author: "Joe"
date: 2026-04-08T10:23:11+08:00
description: "Getting a demo to run only answers whether something can be built. A product has to answer whether it can reliably help users get things done in the messy real world. Between the two lies a wide gap."
draft: false
tags: ["Work Reflections", "Vibe Coding"]
title: "The Gap Between a Demo and a Product"
---

I've lost count of how many times I've repeated this: a demo is a demo, and a product is a product.

I've seen plenty of comments like this on Twitter.

Right after a product launches, someone on the timeline will chime in: "What's so hard about that? I could vibe-code one in two or three days."

Or those classic tech-world tall tales about some full-stack engineer whipping up an app from scratch in half a day.

Every time I see comments like that, I pause for a second. Not because they're lying, actually, what they're saying might be completely true. We're just talking about two different things. What they can build is something that works under ideal conditions. That's called a demo. "It runs" only answers the question, "Can this be built?" It doesn't answer, "Is this a product people will want to use for the long haul?"

Between those two states lies a wide gap.

Vibe Coding has dramatically lowered the cost of going from zero to a working prototype. But it also introduces a subtle blind spot: the moment a demo runs, it's way too easy to underestimate the time and systematic work that still lie ahead.

## Time spent in the long tail

Because of my job, I've been forced to pay close attention to note-taking and document editors for years. Here's a hot take: a document editor, even a simple Markdown one, can't really serve a large user base without at least a year and a half of polish. Before that, it's just a toy. In other words, if you're thinking about building a note-taking or document product, the best time to start was a year and a half ago. The second best time is now.

I've felt this firsthand. When a demo runs, every condition is ideal: users follow the happy path, the data is brand new, and the environment is spotless. We don't even notice these hidden assumptions while building, because nothing has broken them yet.

Once user volume and data grow, though, those assumptions collapse one by one. Copy-paste, undo and redo, cross-device sync, piling-up data, dirty states, backward compatibility: the issues start surfacing everywhere. And there's an even trickier category, which is user behavior itself. People will use your product in ways you never even imagined.

I remember a stretch where it felt like I was fixing the same kind of bug every single day: no new features, just an endless stream of edge cases that "theoretically shouldn't happen." There's no shortcut across that stretch of time. Too many long-tail scenarios and weird states only come out through real usage over time. That phase is dull. It's hard to explain what you're even working on, and there's barely any sense of achievement. You're just grinding down uncertainty bit by bit. That's the nature of the long tail: it's not a phase you can neatly plan out on a roadmap, it's a process you can only wear down with real users and real time.

I used to think turning a demo into a product meant layering things on top of what already worked: add onboarding, add help docs, add error messages, and eventually you've got a product. Later I realized that was off. The difference between a product and a demo isn't how many features it has. It's that the nature of the problem has changed.

A demo answers: can this flow work? A product answers: in most real, messy, unpredictable situations, can it reliably help users get their job done, and keep evolving? On the surface, those two things look one step apart. In reality, they're two completely different battlefields.

## What happens between 60 and 95?

I like using a 100-point scale to think about this.

A 60 means the core flow works. A demo sits somewhere around here. An 80 means core users can reliably finish their tasks under fairly ideal conditions. It already looks complete and hits the bar for usability. A 95 is a whole different dimension, leaping from merely usable to genuinely effortless. It means lots of people use it over a long period of time, throwing messy real-world data, complex inputs, and every kind of long-tail case at it, and it still delivers value steadily. Even when users run into trouble, they don't panic, because they know the product can bring them back safely. At that point, the experience itself becomes a moat.

Going from 60 to 80 isn't all that hard. Initial effort usually gets you there. Going from 80 to 95, though, costs exponentially more for every single step, and the nature of the problems quietly shifts.

The further you go, the more fragile the system gets. Every extra scenario you support brings more edge cases hiding in the corners, and every change risks rippling into somewhere unexpected. Say your product has 50 features; the 51st feature you plan to add might have to account for how it interacts with all 50 before it. A fragile system breaks more easily, and user trust is the one thing that can least afford to be jerked around. It takes a long stretch without major incidents to build up, and a single bad failure can wipe it right back to zero.

Intuitively, the way to keep things under control is subtraction. Yet that's the hardest part of all. As features pile up, every cut touches existing user habits, system dependencies, and past decisions. The cost of every trade-off keeps climbing, making it harder and harder to swing the axe.

Between 80 and 95, visible improvements get rarer, and more effort goes into things nobody notices until they're missing. Smooth cross-device sync, staying light and snappy even with huge amounts of data: users can't always articulate these things, but they can feel them. Usually you have to break them down into fine-grained dimensions and polish them layer by layer. Work like this is hard to spot and rarely brings a rush of accomplishment. You're just taking something that already looks fine and making it far more solid.

## The minimum MVP to cross the gap

To be honest, staring at a battered, half-broken product is pretty much daily life at work. Sometimes you even run into a mess so rough you don't know where to start.

No matter how the way we write code changes, though, the logic of polishing a product hasn't changed much: get it running first, even if it's rough, in your own hands or in the hands of a tiny group of users.

So our job turns into playing Edward Scissorhands, trimming a fully planned product down to a slightly ugly, bare-minimum MVP.

Back when you just clicked around in a dev environment, as long as the main flow worked, it was easy to fool yourself into thinking, "Good enough." The moment you force yourself to use that half-baked build as your daily driver, running real tasks with messy real data, the holes show up everywhere. That's what people call dog fooding.

There's one great thing about eating your own dog food: you're both the unlucky user stepping into every pothole and the mechanic who can patch it on the spot. Whenever something feels clunky, you don't log it in some feedback doc. You fix it right then and there, keep using it, and stumble onto the next issue. It feels like taking that long loop you'd normally have to run through external users and forcing it to spin right at your own desk ahead of time.

Now, with AI Coding, that pace has gotten a little wild. Before, even if you noticed a flaw yourself, the effort of changing the code might make you put it off. Now, the distance between "this feels off" and "fixed" has shrunk dramatically. Using your own product every day feels like running a break-in period on fast-forward.

By the time it actually reaches outside users, at the very least, it's no longer a raw, freshly bolted-together prototype.

## A final thought

Here's an even bleaker truth. Everything I just wrote, from grinding through the long tail to dog fooding to AI-accelerated iteration loops, really only answers one question: how to build a good product. And building a good product is only the ticket to get on the field.

A lot of what decides how far a product goes happens outside the product itself. How people discover it, how it finds a foothold in some channel, what makes users want to stay, how word of mouth slowly spreads. None of that can be solved by writing code alone, and none of it can be dodged by saying "let's polish the product a bit more"...

That said, I'm not trying to downplay what product managers do. At the end of the day, making a product work was never a job any single role could pull off alone.
