---
author: "Joe"
date: 2025-11-29T22:39:11+08:00
description: "Where I draw the line with AI across different kinds of writing: deep collaboration for product specs, AI coding for non-engineers, and keeping blog posts strictly personal."
draft: false
tags: ["AI"]
title: "What I Write With AI, and What I Don't"
---

![Bar chart showing AI penetration across different writing tasks](/images/posts/what-to-write-with-ai-and-what-not/ai-penetration-chart.webp)

As someone who writes for a living, I spend my days writing product specs, drafting blog posts, and occasionally coding a bit when needed. I've tried using AI for all of them.

Honestly, AI does a pretty good job at every single one. So good, in fact, that I sometimes catch myself wondering: is our resistance to AI right now basically the same as how our parents used to distrust washing machines? Sure, it's fast, but how could a machine ever wash clothes as thoroughly as doing it by hand?

To figure out where the boundary sits between what I let AI do and what I don't, I had to start by splitting text work into two buckets: solution-oriented writing and expressive writing. Their goals are completely different, and that's what decides how far AI gets to step in.

## Letting AI write product specs

The goal of solution-oriented writing is thorough thinking and airtight logic. It's also the place where personal voice matters the least.

Just like how people love to exaggerate the state of AI coding right now, I almost never write product specs completely from scratch by hand anymore. That said, I don't buy the whole "generate a complete spec from a single prompt" nonsense either.

By sheer volume of actual content, AI probably generates around 80% of the final spec. The catch is that everything starts with the other 20%. That 20% is contextual judgment and decision-making, answering questions like:

- What problem is this spec actually trying to solve?
- Who are we solving it for, and what do they really care about?
- Out of all the possible paths, which one do we pick?
- What pitfalls do we need to dodge upfront?

Those judgments usually come from scattered context: meetings, casual offline chats, product research, past project experience, and so on. Even though AI's multimodal capabilities keep getting stronger, handling long documents, screenshots, audio recordings, even video, plus AI browsers that can pull in all sorts of web content, AI can already access quite a bit of context. Still, that's only the tip of the iceberg.

Making information explicit takes real human effort. Most context just sits quietly and implicitly wherever it happened, where AI can't easily reach out and grab it on its own.

Our initial ideas are born where that context collides with our own thinking. AI can lay out every option on the table, but it can't make that final "alright, let's go with this" call for me. It's also great at optimizing within known boundaries, but making the creative leap from problem A to solution B is still a human advantage, at least for now.

So these days, I still do the initial brainstorming myself and put together an outline. Then comes the 80% of close collaboration with AI, which for me currently happens mostly inside Notion AI.

### Why Notion AI

I've shared my Obsidian + Cursor setup before, and it's a solid combo. Still, as long as I need to collaborate with other people, Notion remains my best personal choice. It handles personal note-taking, small-group doc sharing, and public pages all in one place. Plus, I migrated all my old notes from Evernote to Notion a long time ago, so Notion is basically where the bulk of my personal "context" lives.

That said, Notion AI only became genuinely usable after the 3.0 release this past September. Finally, it's no longer just a floating popup menu when you highlight text. That old version was really nothing more than a copy-editing assistant. Now Notion AI has a global chat panel that can flexibly reference all kinds of context, both from inside Notion and from third-party apps.

Better yet, it finally lets you pick your own model instead of forcing you to use Notion's default. Which reminds me of a hot take I've had for a while: I don't trust any AI tool locked to a single model. AI output right now still feels like a gacha game. Every model has its own strengths, so you need to try different ones. You shouldn't tie yourself to just one.

<img src="/images/posts/what-to-write-with-ai-and-what-not/notion-ai-model-selection.webp" alt="Notion AI model selection interface" style="display: block; margin: 0 auto; width: 50%;">

Another nice bonus with Notion AI is that it works well on both phone and iPad, with a very consistent experience. Tedious formatting chores I used to avoid on my phone can now be handled quickly just by talking to it.

### Step 1: using past accumulation as starting context

With Notion AI, all my past accumulation feels like it's been woken back up.

Previously, templates, research notes, and half-baked drafts sitting in folders were mostly "dead" archives collecting dust. Now I can hand that entire backlog to AI in one go. They aren't just passive records anymore; they're the best possible training material for helping AI understand how I think.

Just by referencing that context, AI quickly aligns with my standards and mental models, turning a fuzzy initial idea into a well-structured first draft that still carries my personal imprint.

### Step 2: cutting down on avoidable mistakes

To be frank, if you just ask AI to generate content outright, it doesn't just make mistakes; it'll make stuff up with a completely straight face.

Flip that around, though: what if you ask it to poke holes instead?

If it catches even one logical flaw or fills in a single blind spot, that's already a giant leap for civilization. At this stage, I treat AI as the toughest reviewer I could ask for, tireless and always on call, running through my accumulated checklists item by item.

There is one practical trick here, though: work on one section at a time.

You really can't expect to dump an entire document on it and get back spotless feedback. The smaller the chunk, the sharper its eyes get. Checking for gaps means going section by section, paragraph by paragraph.

### Step 3: offloading the grunt work of formatting

Looking through Notion AI's deep thinking logs, I noticed it seems to wrap each formatting action as its own standalone "tool." That means the old Format Painter from Word is basically history. Now I can just say what layout I want and batch-adjust formatting across the board.

In my own docs, my favorite structured formats are simple tables and Databases. Watching AI turn a messy pile of raw text into a clean, complete Database in seconds is still pretty mind-blowing.

After a final round of fine-tuning together with AI, the spec is pretty much ready to ship.

### Step 4: creating even more accumulation

And that closes the loop nicely.

Just like I mentioned in Step 1, we use past accumulation to speed up writing specs. And every finished spec, in turn, creates new, higher-quality accumulation.

Those freshly finalized specs capture the latest product thinking, tighter SOPs, and battle-tested best practices. They aren't static, useless archives anymore; they become the context for the very next round.

AI really has gotten this compounding flywheel spinning. As the backlog grows, every new spec starts from a higher bar, comes together faster, and covers more ground.

![Flywheel effect diagram](/images/posts/what-to-write-with-ai-and-what-not/flywheel-effect.webp)

## Letting AI write code

AI has basically become my 3D printer for software.

If using AI to write specs is like stepping harder on the gas in a fast lane I was already driving in, then AI coding for a non-engineer like me is a leap from impossible to possible.

Even though Vibe Coding is still controversial, I've genuinely been using AI as my coding proxy. It has brought ideas that used to live only in my head into the real world:

- **A fully customized personal site**

No longer boxed in by off-the-shelf templates. From the visual theme and content structure to automated distribution, every piece is built the way I imagined it. The whole project is open-sourced as a repo on GitHub and gets regular updates. One thing I always recommend: if you want to learn coding with AI, building a personal site is the best starter project. It walks you through the full cycle of writing code, building, deploying, and hosting, instead of leaving you with a toy that only runs on localhost.

- **Docker services on my home NAS**

I used to be stuck just grabbing whatever pre-built images other people put out there. Now AI lets me write and deploy my own Docker images based on whatever I have in mind. Docker has truly turned into my personal playground. When I want a service, I don't hunt for workarounds anymore; I just build it myself, and it costs nothing to run.

- **Bespoke little apps built on a whim**

Things like the browser extension [CopyURL](https://copyurl.houjoe.me/zh-CN/), built so I can copy browser tab links in different formats with less friction; or [OmniAudio](https://omniaudio.info/zh-cn), a service that turns any web page into a podcast I can listen to while cycling.

In the coding world, even though AI generates 100% of the characters, I still stick to a product manager's workflow: write a clear spec first, then break it into steps for AI to execute. That "build an app from a single prompt" claim is pure nonsense too, honestly.

## Not letting AI write blog posts

Just like what you're reading right now, I barely let AI touch my blog writing.

Sure, AI can effortlessly churn out logically tight, polished, "correct" prose. But for expressive writing, being "correct" isn't the point. Honestly, "efficiency" isn't either.

I mentioned an idea earlier in [Why Start a Blog?](/en/posts/why-start-blogging/): Writing is refined thinking. Putting words down is how implicit thoughts become explicit. Only by grinding them out onto the "page" do you actually untangle what's in your head.

If you skip that painful but necessary process and jump straight to a spotless AI-generated result, you give up the chance to have a real conversation with yourself. On top of that, I don't want the texture of my thinking, my lived experiences, or even my personal biases to be standardized by an algorithm. Being yourself might be the rarest thing left these days. It used to be that you worried about parroting the crowd. Now it's parroting AI.

Of course, that doesn't mean I reject AI's input altogether. Every now and then I'll ask AI to suggest better phrasing, treating it like a writing coach to help me step outside my usual vocabulary bubble.

## Closing thoughts

So what should our attitude toward AI be? I don't really know. It's changing by the day, and it varies from person to person anyway.

It reminds me of modern driver-assistance systems. On long road trips, I can't imagine driving without it anymore. Still, because it makes mistakes, I don't rely on it blindly; I use it selectively on those dullest, most standardized "highway" stretches.

Back when I drove entirely on my own, 400 kilometers in a day was my absolute limit. Now, with its help, I can push up to 1,200 kilometers in a single day.

The point isn't to hand the wheel over to AI, though. It's to keep the joy of driving while reaching places much farther than we ever could before.
