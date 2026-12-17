---
author: "Joe"
date: 2021-11-24T12:00:00+08:00
description: "Exploring Emotn, a free, ad-free Android TV app store, and how to install and use streaming apps on a Chinese Android TV"
draft: false
tags: ["Tech & Tinkering"]
title: "Tinkering With Chinese Android TV: Starting With Emotn"
---

![Emotn Store preview](/images/posts/emotn-android-tv-exploration/emotn-store.webp)

Table of contents ⬇️

## What is Emotn?

It's a free, ad-free Android TV app store that lets you install apps like YouTube and Netflix without needing Google Mobile Services on your TV. Opening it gave me the same feeling as opening the official Google Play Store on the international version of the Xiaomi Mi Box, and that immediately got me in the mood to tinker with my TV setup.

[Official Emotn Store download page](https://app.emotn.com/)

> 💡 Emotn lets you upload your own APK files and transfer/install them on your TV using a share code, no account needed. Super convenient.

## Installing Emotn is super easy

Just download the APK file onto a USB drive and plug it into the TV to install. Since the built-in file manager on my JMGO projector doesn't recognize anything other than video and image files, I also had to grab ES File Explorer to open the APK on the USB drive. Luckily, JMGO doesn't restrict installing apps from unknown sources, so it went straight through without a hitch.

[ES File Explorer official website](http://www.estrongs.com/)

## Apps I installed

### First up, YouTube

My wife and I are already very used to subscribing to channels and watching videos on YouTube. Before this, we used an Xbox connected over HDMI. With an Xbox you barely have to worry about anything since it's an officially supported device.

Installing it on a Chinese Android TV, though, comes with all sorts of weird little quirks. I downloaded the regular YouTube TV app first, and it just wouldn't let me sign in, crashing the moment I clicked. In the end, I switched to Smart YouTube TV (reportedly built by a Russian developer), and that worked. It's even supposed to block ads, though I'm a YouTube Premium subscriber so I can't verify that part.

[Smart YouTube TV homepage](https://smartyoutubetv.github.io/)

### Netflix didn't work out

Netflix is super picky about devices. Only certified devices can run the standard Netflix TV app, which is basically out of the question for a Chinese Android TV. Emotn recommends installing a version called Netflix for Pad instead, but it didn't play nicely with my TV remote. There were annoying little flaws, like not being able to pick a specific episode with the remote. Out of frustration, I uninstalled it.

> Update (December 7, 2021): With no better option available, I went back to using Netflix for Pad just so I could watch Netflix.

### Huya TV v3.12.1

This is an older version of Huya (a major Chinese live-streaming platform) that I've kept archived for a long time. Newer versions of Huya TV stripped out tons of content, so only v3.12.1 and earlier have the full catalog. I'm holding onto it so I don't lose it later.

![Huya TV shutdown notice](/images/posts/emotn-android-tv-exploration/huya-tv-notice.webp)

> Update (December 4, 2021): Huya TV has been shut down.

### Bilibili TV v1.6.2

Just like Huya TV, only a specific older version still has the full content library.

### Kodi, the all-in-one media player

Unfortunately, my JMGO projector can't run the latest version of Kodi properly. Kodi is unbelievably powerful, and I'd even set up a dedicated note page just to dig into it. Guess I'll have to wait for JMGO to update its OS and try again. Damn it.

[Kodi official website](https://kodi.tv/)

Recommended YouTube videos to learn about Kodi (in Chinese):
- [What is Kodi and what can it do? An intro and some myth-busting](https://www.youtube.com/watch?v=XEHoepm-ivg)
- [How to actually use Kodi (playlist)](https://www.youtube.com/playlist?list=PLTI5d7Gwez7pdJ_S-AV1tDrFFdwRly_e4)

![Kodi interface preview](/images/posts/emotn-android-tv-exploration/kodi-interface.webp)

### Over 6,000 live TV channels worldwide

First I installed a streaming client called IPTV through Emotn, then I added a playlist of live TV sources maintained by a generous GitHub user. You get access to a massive number of live TV channels, and you can favorite them too. All of a sudden, my Chinese Android TV felt downright international.

Here's the GitHub repo for the live TV sources, complete with tutorials and tools:
[https://github.com/imDazui/Tvlist-awesome-m3u-m3u8](https://github.com/imDazui/Tvlist-awesome-m3u-m3u8)

## Finally: bypassing the firewall at home

For bypassing the firewall, I use an R2S soft router running OpenWrt with the ShadowSocksR Plus plugin, paired with a Xiaomi router. The main point is making it easy for every computer, phone, console, and TV box at home to get past the firewall automatically. It's a bit complicated to explain here, so I'm linking the tutorials I followed. You'll need to dig into it yourself, and maybe I'll write a dedicated post about it sometime.

Recommended YouTube videos on soft routers (in Chinese):
- [Key things you need to know before buying a soft router](https://www.youtube.com/watch?v=NwJtD_JBfeI)
- [OpenWrt's big three proxy plugins tested: Clash, SSR Plus, and Passwall speed comparison](https://www.youtube.com/watch?v=jwd7wvqcDYY)

My proxy service provider is AgentNEO. It works with Netflix and has been stable. Link: [https://agneo.co/?rc=epng2diu](https://agneo.co/?rc=epng2diu)
