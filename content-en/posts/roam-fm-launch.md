---
author: "Joe"
date: 2026-01-17T17:04:47+08:00
description: "The story behind building Roam FM, a random world radio app for Mac, from a rough prototype on my NAS to a full product built 100% with AI coding."
draft: false
tags: ["Tech & Tinkering", "Random Ideas", "AI", "Building Log"]
title: "The Middle East One Moment, North Korea the Next: Let Radio Take You Around the World"
---

I recently built an app as a side project and casually posted it on Reddit to test the waters. I didn't expect it to quickly rack up nearly 400 upvotes, along with a bunch of comments and DMs.

Honestly, the app itself isn't complicated. It's called Roam FM, a radio tool that sits right in your Mac menu bar.

The twist is that it's all about random roaming. Every click drops you into a random corner of the world, and a 3D globe spins along with it to center your destination, giving you an immediate sense of where the station is broadcasting from.

One moment you're in the Middle East listening to Arabic chanting, and the next you're deep in Africa, lively and unfiltered. Or maybe you've just hopped over to Southeast Asia for a burst of tropical air, and before you know it, a fiery, upbeat North Korean radio broadcast is playing in your ears.

To me, that's a pretty concrete picture of what roaming the world feels like.

![Screenshot of Roam FM showing the 3D globe and radio station details](/images/posts/roam-fm-launch/image.webp)

As a small milestone, I figured I'd document how this tool went from zero to one. You know, the kind nobody asked for, where I just go ahead and share it anyway, haha.

## Outdated Radio, Still Close to My Heart

It's a cliché story, I know, but I really do love radio. Back in 2014, I left my old radio at my parents' place because I couldn't stand how traditional late-night broadcasts were getting taken over by awkward medicine ads. Then a couple of years ago, I stumbled upon Radio Garden, a website where you can tune in to radio stations all over the planet on a spinning globe. That was the earliest inspiration for Roam FM. Even though you had to click around manually in a browser, the joy of exploring the world's sounds was genuinely captivating.

![Screenshot of the Radio Garden website showing global radio stations on a 3D globe](/images/posts/roam-fm-launch/CleanShot_2026-01-16_at_2158422x.webp)

## An Accidental Byproduct on My NAS

![Early prototype interface of the focus timer and radio tool running in a NAS Docker container](/images/posts/roam-fm-launch/159f0000-541e-4758-a920-2c4f7c29bf0b.webp)

For a while, I was really into tinkering with my home NAS and self-hosting all kinds of tools, like the setup I shared earlier for [syncing Tesla trips seamlessly into my calendar](/posts/tesla-calendar-integration).

Later, to replace TickTick's focus timer, I "reinvented the wheel" inside Docker. I built two kinds of background audio into it: standard white noise like rain or café chatter, and a random radio mode, which became the earliest prototype of Roam FM. I handpicked around 100 non-Chinese stations. Each click played one at random, showing nothing more than the station name and country.

To my surprise, I ended up liking this "side feature" way more than the focus timer itself.

So I kept "beta testing" it on my NAS for a month or two. During that time, I kept tweaking those deceptively simple randomization rules and adding more stations. Bit by bit, it grew from a bare-bones script into something with real life to it, until I finally decided to hatch it out of my NAS for good.

## 100% AI Coding

To be honest, as a product manager who can't code, it takes a bit of courage to publicly admit, "This was built with AI coding." In a lot of people's eyes, AI-written code basically equals a "toy." Luckily, Roam FM really is a "toy" meant for company and atmosphere, which took a lot of the pressure off.

Looking back at the whole process, aside from the core radio streaming itself not involving AI tech, 100% of the code for both the app and the landing page was written by AI. Along the way, I gave Cursor and Windsurf another spin, and eventually finished the entire project in Claude Code. One quick takeaway: if you're a complete beginner, I'd still recommend starting with Cursor. Claude Code only really starts to make sense once you have a bit of experience under your belt, since the barrier to entry is higher and it's not as plug-and-play.

On the design side, contrary to what many people might expect, this app had no design mockups, not even wireframes. Thanks to Apple's mature design guidelines, I just described what I had in my head to AI and iterated as we went. The one thing that never quite clicked was generating the app logo with Lovart and Nano Banana. Something always felt a little off, so in the end I asked a designer friend for help.

As for copywriting and localization, I basically provided the skeleton and let AI flesh it out. Roam FM currently supports Simplified Chinese, Traditional Chinese, English, Japanese, and German. I added German specifically because backend stats showed that German paying users were, surprisingly, the largest group.

Even the tedious App Store Connect submission flow was handled by sending screenshots to AI and having it walk me through every field step by step.

Of course, it wasn't all smooth sailing. As the famous quote goes: The first draft of anything is shit.

Looking back now, version one really was ugly.

![Screenshot of the first version of Roam FM](/images/posts/roam-fm-launch/CleanShot_2026-01-13_at_2340282x.webp)

## An Unfinished "App Store Launch"

Once the code was done, the real challenge began.

I had thought that at least this time I'd cleared the technical feasibility hurdle with no blockers left, and that it would go better than my previous idea, which died back in the demo validation stage. I didn't expect to get stuck on the very last step: app review. First I got completely dizzy navigating the complex backend, and then the app got rejected outright, and it's still stuck there now.

At that point, chatting with AI wasn't enough anymore. I reached out to several developer friends around me, and even emailed overseas indie devs who had successfully launched similar apps. Putting everything together, App Store review is done by humans, the policies aren't exactly transparent, and because Roam FM deals with radio streams, approval basically comes down to luck. Some make it through, and some just don't.

That's probably my biggest regret. My original plan was to bring Roam FM to every Apple platform, especially the iPad, because on an iPad it feels much closer to a physical world-band radio, complete with a globe you can spin right in your hands.

Thankfully, there's always another way out. Among the backup options, I landed on Gumroad. It's probably the lowest-effort third-party service I could find for selling software and handling license-key activation without having to build a custom backend. Still, if you know of any better alternatives, I'd love to hear them.

Even without the App Store, notarizing and packaging a Mac app still requires an Apple Developer account anyway, so it didn't feel like a waste.

## Wrapping Up

Either way, this little toy is finally out in the world.

Here's the website: https://roamfm.app/

If it manages to pull you away from the noise for a moment and let you zone out on the other side of the planet, that's more than enough. Here's hoping your random roaming leads you to an unexpected sound that makes you pause...
