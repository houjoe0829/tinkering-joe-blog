---
author: "Joe"
date: 2026-02-12T22:14:36+08:00
description: "The brief journey of Instant AI, from the early Quick AI design to launching and sunsetting my first Mac app."
draft: false
tags: ["AI", "Vibe Coding", "Work Reflections"]
title: "The Brief Journey of Instant AI: Sunsetting My First Mac App"
---

Probably nobody cares when a tiny product gets sunset, but I like giving things a proper ending.

Instant AI was a minimalist AI client I built on Electron, with a single-column interface and nothing extra. Now, I'm getting ready to shut it down.

![Screenshot of Instant AI](/images/posts/instant-ai-journey-end/CleanShot_2026-02-12_at_2129182x.webp)

## A Story Older Than Instant AI

Actually, the idea behind this product goes back much further than Instant AI itself. Back when AI was just getting started, I wanted to build a minimalist AI client. Together with a friend who did Swift development, I designed the very first version and called it Quick AI.

Back then, AI coding was still pretty rough, so we had to collaborate the traditional way. Both of us were working on it part-time, progress was slow, and we only made it to the demo stage before OpenCat came out. Plus, I have a personal rule when building products: if there's no clear progress after a certain point, cut your losses. So Quick AI just stopped right there.

![Quick AI design mockups](/images/posts/instant-ai-journey-end/CleanShot_2026-02-12_at_2109492x.webp)

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Quick AI design mockups</em>
</div>

## The Right Timing

The idea came back to life when DeepSeek launched. Compute was tight, and third-party API tokens from major cloud providers suddenly took off.

This time I found an open-source project called [DeepChat](https://deepchat.thinkinai.xyz/) and decided to build on top of it. The core idea stayed the same: keep it minimalist, cut anything that wasn't essential, and add a [Slidepad](https://slidepad.app/)-style interaction so you could summon it from the edge of the screen anytime.

To be honest, though, my main goal with this product was to go through the whole desktop app pipeline myself: compiling, packaging, code signing, and distribution. It was also an important experiment along my Vibe Coding journey.

![Launch post on X](/images/posts/instant-ai-journey-end/CleanShot_2026-02-12_at_2113242x.webp)

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>Launch post: <a href="https://x.com/houjoe1/status/1897850866956484666">https://x.com/houjoe1/status/1897850866956484666</a></em>
</div>

And just like that, Instant AI went live as my very first Mac app. After launch, plenty of folks on X helped out with likes and reposts, which felt like pretty solid feedback.

## The Cost of Free

Instant AI was completely free from day one. The reason was simple: I didn't have enough AI coding experience yet, had no idea how long I could maintain it, and figured I'd rather make no promises to users at all. That's definitely not the textbook way to build a product, but at the time it felt like the most honest one.

As it turned out, it really was hard to maintain. Even bugs that looked simple took a huge amount of effort to fix. And being free also meant there wasn't much motivation to keep maintaining it. Once the official Claude and ChatGPT desktop apps got better and better, I stopped opening Instant AI myself. There's no point keeping a product alive when even I don't use it anymore.

## A Proper Ending

So, I'll let it end nicely right here...

Still, continuing to build products remains my goal.

Instant AI is going offline, sure, but plenty of the ideas behind it will carry over into future projects. That single-column layout, for instance, is still the kind of minimalism I want to keep pursuing. A product rarely succeeds on the first try. What matters is keeping at it. Who knows, maybe one day you'll spot a trace of it in another product.
