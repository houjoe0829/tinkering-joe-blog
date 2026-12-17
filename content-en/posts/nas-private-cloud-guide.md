---
author: "Joe"
date: 2023-10-29T12:00:00+08:00
description: "A practical beginner's guide to setting up a home NAS private cloud, from choosing the right hardware to real-world use cases for media streaming and data backup."
draft: false
tags: ["Tech & Tinkering"]
title: "NAS Private Cloud: A Must-Have for Watching Movies in China"
---

> A NAS is a piece of hardware for private home storage. In practice, you can think of it as your own personal cloud drive.

Too bad ZSpace (the NAS brand I'm about to recommend) doesn't even have a referral program. Otherwise, I would've finished this post way sooner. Turns out doing things purely out of love isn't the strongest motivator. I dragged my feet on this on and off for at least two months.

## Why do you need a NAS?

> Definitely not just because I'm hitting middle age...

People joke that a NAS, a soft router, and fast chargers are the holy trinity of middle-aged guy toys. I can't even argue with that. For me personally, though, the biggest reason is that the streaming experience in China has gotten visibly worse. Paying for a subscription no longer covers the shows I actually want to watch. On top of that, you even have to pay extra for a separate TV membership here, not to mention all those early-access paywalls and VIP-only ads across major streaming platforms. It's as infuriating as it sounds.

On top of that, fewer and fewer overseas movies and TV shows can get an official release in China. I don't really need to elaborate on this, since even ordinary viewers can feel the squeeze by now. A side effect of all this hit me directly in March 2023: I opened my Baidu Netdisk and found that more than half of the American TV shows I'd stored there had been deleted without any notice. I was furious.

And honestly, I have a feeling this whole streaming environment is only going to get worse. No doubt about it. If you know, you know.

With a NAS, since you have your own local storage, you can download files directly to it using various tools (like Xunlei, a popular Chinese download manager). The NAS media player then scans your files and automatically matches movie posters and metadata (commonly known as "scraping"). In the end, everything turns into a sleek poster wall, and nothing will ever get wiped out without warning again.

Of course, that's just one of the most common ways to use it.

![Movie poster wall on my NAS](/images/posts/nas-private-cloud-guide/Untitled.webp)

## How to choose the right NAS for you?

> Love tinkering? Go with Synology. Don't want the hassle? Go with ZSpace or another Chinese consumer brand...

Even though Chinese NAS brands have been trying hard to flatten the learning curve, setting up and maintaining a NAS still isn't as effortless as using a smartphone. You do need some basic computer and networking knowledge, so it's definitely not a blind buy for everyone.

Also, anyone shopping for a NAS will inevitably run into well-known brands like Synology. Products like that have a more mature ecosystem and better privacy, but they come with higher maintenance overhead and require more technical know-how to get the most out of them.

What I wanted was "just the right amount of tinkering": plenty of room to play around, yet easy to set up and low maintenance. That's why I went with ZSpace (a popular Chinese consumer NAS brand), where all you need is a phone number to finish the entire initial setup. If anyone from ZSpace's marketing team is reading this, please remember to send over my sponsorship check.

[ZSpace Official Website: Preserving Life's Best Moments with Tech](https://www.zspace.cn/)

Check out their official site yourself. UGREEN also makes its own NAS, though I haven't used it, so I won't go into detail.

![What a NAS looks like, basically a slightly smaller desktop tower](/images/posts/nas-private-cloud-guide/Untitled%201.webp)

Honestly, the comparison is a bit like Lark (Feishu) versus Slack. The former connects your calendar, docs, chat, and office tools into one tight package that works as soon as you log in with your phone number. The latter is more open, giving you freedom to piece together your own calendar, docs, and integrations with better extensibility, but you have to configure it yourself. Both have pros and cons, so you just need to be clear about what you want and how much time you're actually willing to put in.

## What can you do with a NAS?

Watching movies and shows is easily the main event, and the experience is fantastic, especially streaming HD over a local network. Next up are photo backup and browsing, plus using it as a private cloud drive. A NAS covers almost everything a regular cloud drive does, without making you worry about running out of space.

## How I actually use my NAS

> I started out with 21 TB of mechanical hard drives, so storage anxiety is officially a thing of the past...

Almost everything I used to do on cloud drives has now moved over to my NAS.

![NAS storage space](/images/posts/nas-private-cloud-guide/Untitled%202.webp)

### A private media library everywhere

I can access my NAS over LAN or remotely from my computer, phone, Apple TV, Steam Deck, and even my Tesla. Watch history and progress sync across every device. Even when I'm at a friend's place and they don't have the NAS app installed, I can just open it on my phone and cast directly to their TV. Remote access works anytime, anywhere.

My private media library has already grown to well over 10 TB, and I've opened it up to my parents and close relatives as well. Everyone gets their own separate sub-account so we don't mess up each other's watch history. All I have to do is keep adding new movies and shows regularly. It lowers the barrier for everyone else and saves the family from paying for annual memberships across a bunch of streaming apps.

Plus, once you get used to hunting down media files, it gets easier and easier over time. It's a skill you build up.

![Photos mapped by location](/images/posts/nas-private-cloud-guide/Untitled%203.webp)

Another small perk worth mentioning is much better offline viewing. When I cache movies offline at home, the transfer speed is close to a local file copy, so an HD movie finishes downloading in a minute or two, and you can actually watch it with zero internet connection. Ironically, back when I used Aliyun Drive to cache movies offline, I found out on a plane that you actually had to be online first just to open the app and access your offline downloads. At that moment, it felt like a massive insult to human intelligence.

People often say the biggest movie-watching upgrade with a NAS is video quality. If you download Blu-ray or 4K rips, streaming them on your local network is completely effortless. My projector is only 1080p, though, which is plenty good enough for me.

### A smart-enough NAS photo gallery

ZSpace comes with its own built-in photo app, ZPhotos, which runs local image recognition to identify different scenes and faces. It's not as accurate as Google Photos or Apple Photos, sure, but it's more than good enough. It can also read photo geotags and plot all my pictures on a world map, which is pretty fun to browse.

![NAS photo gallery interface](/images/posts/nas-private-cloud-guide/Untitled%204.webp)

I used to have to clean out my iPhone photos regularly, and now I don't worry about it at all. Almost 150 GB of photos with dual backup on the NAS only takes up around 300 GB.

### A private cloud drive for syncing files

Before getting a NAS, I relied on my limited iCloud storage to sync files. Now I use my NAS the exact same way, except all my daily screenshots, screen recordings, and DEVONthink databases live on ZSpace. It syncs faster than iCloud, and there's zero storage anxiety.

![NAS Time Machine backup](/images/posts/nas-private-cloud-guide/Untitled%205.webp)

### Time Machine backups for Mac

I'd always wanted a reliable backup for my Mac so I could restore it quickly if anything went wrong. I used to have a 1 TB external drive that I had to plug in manually every so often. Now I just turn on Time Machine backup through the ZSpace app, and whenever my Mac is on the local network, it backs up automatically.

Recently, I sold that 1 TB drive on Xianyu (China's secondhand marketplace).

### Expandability with Docker and virtual machines

ZSpace supports both Docker and virtual machines. I haven't tried virtual machines yet, but I've already spun up a few Docker containers. The two I use most are qBittorrent as a backup downloader to get around content filtering on domestic download tools, and Syncthing for peer-to-peer file syncing so my Steam Deck game screenshots automatically sync straight to my NAS without a central server. New screenshots even map automatically into ZPhotos.

![Docker services](/images/posts/nas-private-cloud-guide/Untitled%206.webp)

## A few extra tips

- ZSpace supports two-way backup with both Baidu Netdisk and Aliyun Drive, though without a paid membership, the speed is basically zero.
- If you stream remotely a lot, it's worth getting a higher upload bandwidth at home for a smoother experience.
- For finding movie files, I recommend [http://www.dytt8.net](http://www.dytt8.net/), hands down.
- If you want to mess around with Docker, it helps to know some tech, have a tech-savvy friend, or just ask AI.
- Make sure to turn on dual backup for important data, especially your photos. Movies and shows are always easy to find again.
