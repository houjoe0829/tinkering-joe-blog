---
author: "Joe"
date: 2026-11-23T12:28:28+08:00
description: "Switching from Claude and OpenAI to Google AI Ultra: hands-on model comparisons, cross-region billing hoops, and thoughts on AI subscriptions and personal workflows."
draft: false
tags: ["AI", "Tech & Tinkering"]
title: "Tinkering with Google AI, Then Upgrading to Ultra"
---

Online hype around Google's models has been everywhere the past couple of days. You can tell people have been suffering through Claude account issues for way too long and are relieved to finally have something that can step up.

I tried Google AI Pro the night before last, and yesterday I went ahead and upgraded to the $100 Ultra plan.

Earlier this year, Claude Opus handled pretty much everything for me until my account got banned in October, at which point I moved over to OpenAI's Sol model.

After 6.2 Sol dropped, I came away slightly disappointed with OpenAI. For a top-tier model, its main flaws still weren't fixed: poor visual taste and chronic over-engineering.

This example shared by a user on X sums it up best: everything you asked for is there, yet it still looks bad, and plenty of things you never asked for got stuffed in out of sheer overthinking. That creates a side effect too: tasks take forever, and you have no idea what it's doing in the background, just endlessly hammering away at it over and over.

<a href="/images/posts/upgraded-to-google-ai-ultra/astra-defensive-design-example.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/astra-defensive-design-example.webp" alt="Example shared by @10xmylife on X" style="width: 787px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Example shared by @10xmylife on X</em>
</div>

With Google AI showing up, especially Neon 4, people like me with zero design training can finally call AI output a "design" again instead of just a "prototype." It's actually presentable now.

From my own hands-on feel, though, a big chunk of the praise online comes from people simply not being able to use Claude. On pure capability, Claude Opus 5.5 is still my first choice: solid taste, practical communication, and effortless to work with. If you don't have that option, however, Google AI's Neon 4 feels better to use than OpenAI's Sol right now. Its writing in particular beats both Opus and Sol in my view, and it makes up for Sol's weak design sense.

So what's the catch?

Google AI does accept Visa cards issued in China, which lets a lot of people subscribe on their own, yet its network requirements are just as strict as Claude's, and the account itself takes a bit of tinkering.

Step one is changing your account region to the US. That request usually goes through within an hour.

<a href="/images/posts/upgraded-to-google-ai-ultra/google-region-change-confirmation.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/google-region-change-confirmation.webp" alt="Google account region change confirmation notice" style="width: 567px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

Once the migration finishes and you're ready to pay, make sure you select the right payments profile. Anyone who has switched regions before often ends up with multiple payment profiles under the same account, so don't pick the wrong one.

<a href="/images/posts/upgraded-to-google-ai-ultra/google-select-payments-profile.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/google-select-payments-profile.webp" alt="Selecting the right Google payments profile" style="width: 367px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

Right before checking out, two more things are worth sorting out first: switch your proxy to global mode, and complete account verification. Usually, just opening [payments.google.com](https://payments.google.com/) will pop up the verification prompt.

<a href="/images/posts/upgraded-to-google-ai-ultra/google-payments-verify-identity.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/google-payments-verify-identity.webp" alt="Google Payments Center identity verification prompt" style="width: 912px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

As for billing, I saw plenty of people jumping on the Black Friday deal for an annual Google AI Pro plan. Honestly, I wouldn't recommend it. Sure, Google's bundle is super generous, throwing in cloud storage, YouTube, and other perks on top of AI usage. Still, AI products just aren't suited for annual subscriptions. Things shift way too fast. Just think back six months ago, when everyone was singing praises for OpenAI's Codex. Plus, judging by Google AI's track record, its capacity and consistency have never been the steadiest.

My own daily driver keeps changing anyway. The pairing strategy hasn't moved much: one big $100 plan from a top-tier provider, plus a smaller $20 multi-model aggregator plan. Before it was Claude, then OpenAI, and now it's Google AI's turn. My local agent setup has already been adapted to each provider's CLI, with skills, memory, context loading, and conversation history all decoupled cleanly.

I'm still looking forward to OpenAI's next model, yet the takeaway stays the same: cut down your dependence on any single model, and focus on building a reliable delivery workflow of your own.
