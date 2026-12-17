---
author: "Joe"
date: 2026-04-27T22:38:14+08:00
description: "Shadowrocket for Mac doesn't capture system traffic by default. Turn on Force Route under Tunnel settings so CLI tools actually go through the proxy."
draft: false
tags: ["Tech & Tinkering"]
title: ""
---

I'd been wondering about this for a while: with roughly the same proxy rules, turning on QuantumultX on my Mac lets me use all kinds of overseas AI services without any trouble.

With Shadowrocket turned on, though, Claude Code in the terminal or desktop app kept telling me I was in an unsupported region. Recently, one of my go-to proxy providers emailed to say they were dropping support for QuantumultX, which finally forced me to deal with it.

Turns out, when you turn on the Mac version of Shadowrocket, by default it only opens a local HTTP proxy port at `127.0.0.1:1082` without taking over system traffic. That means browsing usually works fine, while non-browser tools in the system environment don't.

All you need to do is open Settings > Tunnel and turn on Force Route. Leave everything else untouched, like Include All Networks, Include Local Networks, Include APNs, and Include Cellular Services.

I owe Shadowrocket an apology.

Here's a quick breakdown of what each option in the Tunnel settings does, so it's easier to see why Force Route alone is enough. Just a heads-up, though: I put this together tinkering with AI, so some of it might be off:

| Option | What It Does |
| --- | --- |
| Force Route | Makes the tunnel's routing rules take priority over any local custom routes. Once enabled, traffic from CLI tools like the terminal enters the tunnel, and Shadowrocket's rules decide whether to proxy it or connect directly. |
| Include All Networks | Routes all network traffic through the tunnel (except certain essential system services). More aggressive than Force Route. |
| Include Local Networks | Routes LAN traffic through the tunnel as well, which affects local services like AirPlay, AirDrop, and CarPlay. |
| Include APNs | Routes Apple Push Notification service (APNs) traffic through the tunnel. Usually not needed. |
| Include Cellular Services | Routes cellular network traffic (VoLTE, Wi-Fi Calling, MMS, etc.) through the tunnel. Only relevant on mobile networks. |
