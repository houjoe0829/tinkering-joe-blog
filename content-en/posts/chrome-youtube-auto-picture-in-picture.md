---
author: "Joe"
date: 2026-10-25T15:58:48+08:00
description: "Enable two Chrome experimental flags so YouTube videos automatically pop into picture-in-picture whenever you switch to another app and cover the browser window."
draft: false
tags: ["Tech & Tinkering"]
title: "How to Get Automatic YouTube Picture-in-Picture in Chrome"
---

I wanted a tiny quality-of-life feature on my Mac: when I'm watching YouTube in Chrome and switch to another app, the video should automatically shrink into a floating window in the bottom-right corner and keep playing.

I know Chrome has an official extension for this, but you have to trigger it manually every time.

I also know there's a third-party extension called Pip that supports auto-triggering, with one catch: you have to switch to another browser tab first. Think about it, isn't that basically manual anyway...

My actual daily habit is bouncing between different Mac apps, especially when I'm working alongside an AI agent, which is perfect for watching a video while waiting for the agent to finish.

After digging around online, it turns out Chrome already has this built in, just tucked away under experimental flags.

Open these two URLs in Chrome's address bar, switch both flags to `Enabled`, and relaunch the browser:

```text
chrome://flags/#browser-initiated-automatic-picture-in-picture
chrome://flags/#auto-picture-in-picture-on-window-occluded
```

The first flag lets Chrome initiate picture-in-picture on its own, and the second triggers it whenever the video window gets covered by another window.

After that, just play a video with the sound on, switch to another app so its window covers Chrome, and the mini player pops right out.

There are still a couple of minor quirks for now: the mini player resets its size whenever you open a different video, and YouTube captions don't show up inside it.
