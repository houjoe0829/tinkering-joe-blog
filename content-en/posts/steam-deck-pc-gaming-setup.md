---
author: "Joe"
date: 2024-08-31T12:00:00+08:00
description: "My Steam Deck + gaming PC setup for seamless cross-device play and remote streaming."
draft: false
tags: ["Gaming", "Tech & Tinkering"]
title: "The Ultimate Gaming Setup: Steam Deck + Gaming PC"
---

I'm hardly a hardcore console gamer, though I've been tinkering with gaming gear for a long time. Over the years I've owned a PS5, PS4, Xbox, the original Switch, Switch OLED, Oculus Quest 2, and more. I've sold off most of them by now. What I kept are my Steam Deck and a gaming PC, plus a Switch that's mostly for my wife to play party and casual games.

Buying the gaming PC had been brewing for quite a while. It actually sat on my shopping list for months, and I went back and forth with friends over the specs for several rounds. Then my Steam Deck started stuttering in Chapter 2 of *Black Myth: Wukong*. The moment had arrived. I placed an "impulsive" order that very day, and it arrived on August 22.

The way my wife tells it, this was premeditated all along. She says I found an excuse back in March to sell my PS5 on Xianyu (China's secondhand marketplace). Honestly, the real reason was that the PS5 and Steam Deck felt completely disconnected. Aside from a tiny handful of CD Projekt Red games that support cross-save, you're basically playing two separate lives. In the end, I looked at which one I actually picked up more often, and kept the Steam Deck.

> I have to say, 🔥 Steam Deck + Gaming PC really is the ultimate gaming combo.

Not only does Steam handle cloud saves across devices, you can also stream games remotely from one machine to another. I can lounge on the couch with a controller in front of the TV, or prop myself up in bed with the Steam Deck streaming *Black Myth: Wukong* from the PC, with zero stutter and much better battery life. Better yet, I can take the Steam Deck out with me, play locally on the go, and pick up right where I left off on the PC when I get home. I've also tried streaming PC games to my Mac for older mouse-driven classics like *Heroes of Might and Magic*. Pure nostalgia.

![Steam Deck local gaming interface](/images/posts/steam-deck-pc-gaming-setup/image.webp)

![Steam Deck streaming from PC over an external network, works pretty well](/images/posts/steam-deck-pc-gaming-setup/image-1.webp)

![Streaming Heroes of Might and Magic from PC to Mac](/images/posts/steam-deck-pc-gaming-setup/image-2.webp)

It gave me the same thrill I felt the very first time I used a note-taking app with cross-platform sync. Watching multiple devices click together like this is almost more fun than the games themselves.

To make the whole setup feel like a true turn-on-and-play console, I tweaked a few details:

## 1. Removed the lock screen and login password

For a one-button, zero-friction boot, I turned off the lock screen and removed the PIN in Windows login settings. I also stripped out all the unnecessary apps and startup items. This is probably the cleanest Windows install I've ever used.

## 2. Auto-launch Steam in Big Picture mode

I set Steam to launch automatically into Big Picture mode on startup. Once the PC boots up, it behaves just like a dedicated console. My Mac already covers all my day-to-day work.

## 3. Set up remote power on and off

I deployed the Docker version of Home Assistant on my NAS, wired it up to PowerShell to handle power on and off, and hooked it into Siri for voice control. To be fair, that route is a bit of a hassle. You're probably better off searching for a PC power-on card that works with Mi Home. Still, going hands-free feels great.

## 4. Streaming with Steam Remote Play

A friend recommended the Moonlight + Sunshine combo, saying the latency is lower. Steam's built-in streaming works right out of the box, though, so I went with the simple option. I can always tinker with the rest later, since streaming isn't my main use case anyway.

## 5. Private sync with Resilio Sync

The only photos on this PC are Steam screenshots. I set Resilio Sync to start on boot and silently sync them straight to the gaming album on my NAS, so they're easy to browse and share. I didn't install a regular cloud drive or NAS client for security reasons, since this machine has no login password.

## 6. Installed a remote control tool

Even though this Windows box is strictly for gaming, I still need to tweak or troubleshoot things now and then. A remote desktop tool is essential, and definitely worth a startup slot.

After trying a few options, I landed on Sunlogin (a Chinese remote desktop tool). It's free, supports remote access from both computers and phones, and doesn't throw annoying pop-ups on startup that ruin the gaming experience.

- **Parsec**: Clean and super fast on a local network, completely falls apart over an external network.
- **ToDesk**: Way too many annoying pop-ups.
- **AnyDesk**: Ugly interface, and the LAN connection was wildly unstable.

## Side notes

**Side note 1**: Selling the PS5 was really a decluttering decision. I just don't have the energy to maintain two devices whose data never talks to each other. Trimming down the software and hardware I have to keep track of is something I do regularly, and it helps keep my attention focused.

**Side note 2**: Using two devices so you can play anywhere turns out to be much more reliable and adaptable than relying on streaming alone. It reminded me of the real appeal of a local-first approach. Cross-device sync has a very tangible charm to it.

Alright, that's it for this post. Back to Chapter 4 of *Black Myth: Wukong*.

![Black Myth: Wukong gameplay screenshot](/images/posts/steam-deck-pc-gaming-setup/game-screenshot.webp)
