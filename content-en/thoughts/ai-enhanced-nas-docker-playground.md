---
author: "Joe"
date: "2025-09-26T22:15:00+08:00"
description: "How AI turned Docker on my NAS into a fun DIY workshop, going from basic deployments to building my own custom containers."
draft: false
tags: ["Tech & Tinkering", "AI"]
title: ""
---

AI has seriously taken the fun factor of owning a NAS to a whole new level.

Especially Docker on a NAS. It stays online 24/7 and can be accessed remotely (via the NAS's own services).

So what is Docker? It's an open-source platform that packages an app and all its dependencies into a lightweight "container," making it quick to deploy and run across different environments. I've always thought of Docker as just a fancier way to run software: browse a list of images, pick what I want, deploy it on the NAS, and call it a day.

Before AI, I barely touched it. Without a technical background, I was stuck picking from other people's limited lists of images, boxed in at every turn. Deploying anything was a chore too, requiring those exhaustively detailed, step-by-step screenshot tutorials I didn't actually understand. With AI around, no more begging around for help. Just talking things through with AI solves most issues. Soft router OpenWrt, smart home hub Home Assistant, Tesla data tracker TeslaMate, you name it: tinker around for a bit and you can get them all up and running.

Lately, though, I've stumbled onto something even more fun: having AI help me build my own Docker images. It turns Docker into a personal DIY workshop instead of leaving me limited to whatever images the pros happened to publish. Just like 3D printing, whenever I'm unhappy with a tool I'm using, I can just build my own and deploy it on the NAS. I get cross-platform remote access and zero-cost data persistence, without even needing to rent a server.

I've also got multi-container data syncing working via Docker Compose. For example, I built myself a Pomodoro timer and deployed TeslaMate locally. Later, I wrote a small calendar service that turns both my Pomodoro focus sessions and my TeslaMate driving logs into calendar events, then feeds them straight into my Mac's built-in Calendar app. Nobody else is ever going to build something this hyper-specific.

On top of that, I treat Docker as an incubator for little tools. Everything starts from scratching my own itch, iterated on whenever I feel like it. Maybe one day one of them will make it out into the wider world, and if it doesn't, that's totally fine. At the very least, the building process itself is a blast, just like playing with building blocks as a kid.
