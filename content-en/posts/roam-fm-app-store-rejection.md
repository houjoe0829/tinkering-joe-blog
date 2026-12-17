---
author: "Joe"
date: 2026-02-11T12:00:00+08:00
description: "The story of how my radio app Roam FM got rejected by the App Store, and how I ended up choosing independent distribution."
draft: false
tags: ["Vibe Coding", "Building Log"]
title: "How My Radio App Got Rejected by the App Store"
---

I built a radio app called [Roam FM](https://roamfm.app/), a native macOS app where the core idea is playing random radio stations from around the world on an interactive globe. Every click spins the globe to a new corner of the map. You hear the broadcast, and you see right where it's coming from. The station data comes from Radio Browser, an open-source, community-driven directory that anyone can use for free.

The moment I finished writing the code, I thought the hardest part was behind me. Turns out, the real obstacle was only just beginning.

![App Store Connect dashboard screenshot](/images/posts/roam-fm-app-store-rejection/CleanShot_2026-02-11_at_2321032x.webp)

Just registering an Apple Developer account was already a whole ordeal, though that's a story for another time. Once I finally had the account, I excitedly submitted the first build, fully expecting it to go live.

Then Apple sent me a rejection.

The reason was Guideline 5.2.3. They said my app provided "potential unauthorized access to third-party audio streams" and asked for written documentation proving I had all the necessary rights or licenses for those radio stations.

I was confused. [Radio Browser](https://www.radio-browser.info/) is an open-source community directory under a public domain license, and stations voluntarily submit their stream URLs there. My app doesn't record, download, or store any audio. It just streams those publicly available feeds in real time.

Apple didn't see it that way.

### Going Back and Forth With App Review

Over the next two weeks, I tried again and again to convince the review team.

In round one, I explained Radio Browser's open-source nature and data license in detail, attached their official statement, and listed other apps already on the App Store using the exact same data source. The review team replied with a template rejection.

In round two, I wrote a more thorough explanation, quoted Radio Browser's public domain statement in full, described the app's technical behavior, and pointed to multiple similar apps as precedent. This time, the reply had one extra line: "Although the website is from an open-source project, the page itself aggregates streaming services, so compliance cannot be guaranteed. Documentation is still required."

In round three, I changed tactics. Instead of leaning on "it's open source," I put together a technical audit report checking the station stream URLs used in the app one by one, confirming none of them had authentication or DRM protection, and attached it to my submission. The reply: the exact same template rejection.

By that point, things were crystal clear. Apple wasn't looking for a technical explanation. They wanted licensing documents from every single radio station. For an app aggregating over 40,000 public stations worldwide, that's basically impossible.

Actually, this isn't a new problem. Back in 2020, an Apple TV internet radio app called [The Bat Player](https://gabekangas.com/blog/2020/08/apple-has-shut-down-the-bat-player/) went through almost the exact same thing: same guideline, same demand for licensing proof, same Radio Browser data source, and it was eventually forced off the store. Six years later, Apple's stance on apps like this hasn't changed at all.

### Reaching Out to Fellow Developers

Strict review standards are understandable. What really leaves you scratching your head is how much of a black box the whole process feels. Same data source, same technical approach: some apps sail right through, while others get rejected over and over.

When the rules aren't transparent, the most direct approach is to ask the people who already made it through.

I found a [list of apps](https://www.radio-browser.info/users) using Radio Browser on their website, picked a few similar ones already live on the App Store, and emailed their developers to explain my situation and ask how they got approved.

To my surprise, everyone who replied was genuinely kind.

Rob, the developer of FrogRadio, said he ran into the exact same rejection a few years ago. Back then, he told the review team that the stream URLs were public, Radio Browser's policy explicitly makes the data free for anyone to use, and stations submit their streams voluntarily. That worked for him, though he was honest that it doesn't work for many developers. His exact words were: "Apple does not seem to want more radio apps."

Ian, the developer of Bedside Radio, was even more generous and shared the full review notes he had submitted. He added that even now, he still worries about getting rejected again every time he pushes an update.

Those replies gave me some peace of mind, and confirmed one plain fact: with the exact same reasoning, some people get approved and others don't.

Huge thanks to Rob, Ian, and the other developers who replied to my emails. The indie developer community really does look out for each other.

### Walking Away From the App Store

After a few rounds of this, I decided to stop fighting it. If the App Store door won't open, I'll take another route.

There are really only four things you lose: downloads, updates, payments, and discovery.

For downloads and updates, I moved to GitHub. The installer lives on GitHub Releases, and inside the app I integrated an open-source auto-update library, [s1ntoneli/AppUpdater](https://github.com/s1ntoneli/AppUpdater), so users can check for new versions and update with one click right when they open the app. All of it is completely free. Thank you, GitHub, for being such friendly infrastructure for indie developers. And without a review queue, shipping updates is way freer too. Fix the code, push it straight to users.

For payments, I went with [Gumroad](https://houjoe.gumroad.com/l/roamfm). After looking around, it was the simplest setup I could find without running my own backend. Users get a license key after purchase and activate it inside the app. The flow is a bit rougher than in-app purchase, sure, but it has upsides too: I get user emails for follow-up communication, and payouts are much faster, once a week.

Discovery is the biggest shift. Without App Store search and featuring, I have to find every user myself. That means taking full ownership of traffic and thinking seriously about how people actually hear about the product. In a way, that's actually a good thing. It keeps me from just tossing the app onto the store and hoping for the best.

### Looking Back

Walking away from the App Store wasn't an easy call. For a brand-new app, the App Store means built-in trust. People can find you organically, pay with one click, and never have to hesitate about whether a download source is safe. Independent distribution can't easily replace that.

It also meant letting go of my original plan to go cross-platform. I've always felt that the iPad is the ideal home for Roam FM: like a real world radio, with a globe right in your hands to spin and play with. That's a small regret I'll have to live with.

Still, things have to move forward. Roam FM is doing just fine. It's just not in the App Store.
