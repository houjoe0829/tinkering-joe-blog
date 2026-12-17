---
title: "Where to Put My Writing: After Zhubai Shuts Down"
date: 2025-02-28T23:46:17+08:00
draft: false
description: "With Zhubai shutting down, here's how I set up my new writing and publishing workflow across WeChat Official Accounts and my own independent blog."
tags: ["Tech & Tinkering", "Random Ideas", "Building Log"]
author: "Joe"
---


> Zhubai was an all-in-one writing platform that made it easy to draft posts and automatically generate a personal site. It was one of the few platforms supporting both email and WeChat subscriptions. Updates basically stopped in 2024, and it's shutting down completely in early 2025.

<img src="/images/posts/writing-after-zhubai-closure/竹白下线.webp" alt="Zhubai shutdown notice" style="width: 50%; margin: 0 auto; display: block;" />

I've tried writing on all sorts of platforms before: Toutiao, Zhihu, NetEase Blog, Notion sites, Qzone, WeChat Official Accounts, and Zine. On and off, I've published over 100 posts so far.

I originally picked Zhubai because its editor was much simpler and easier to use than WeChat Official Accounts. Plus, it supported both WeChat delivery (via a Mini Program) and email subscriptions, with plans on the roadmap for RSS and Feishu (Lark) delivery as well.

Once I noticed last year that Zhubai had completely stopped updating, I started looking for a new home. I still need a place online. After all, writing has basically become a daily habit for me, a kind of public small talk. If you're curious, I wrote about it before: [Why Start a Blog?](/en/posts/why-start-blogging)

Right now, my general setup is simple: WeChat Official Accounts for readers inside WeChat, and an independent personal site for everything outside it.

## Why I chose WeChat Official Accounts

Back when Zhubai was still actively updated, I remember the next planned feature was comments and reader interaction. From a product standpoint, though, that's really hard to pull off in China, especially for a small team. Both the operational costs and compliance risks are huge.

Eventually I stopped expecting interactive features from Zhubai and just looked at traffic stats for feedback. On WeChat Official Accounts, getting interaction is effortless: likes, comments, shares, much more varied feedback, and readers don't need to sign up for yet another account since everyone already has WeChat.

Also, unlike a few years ago, WeChat Official Accounts now bring in a lot more platform-driven traffic through recommendations and WeChat Search. More people can actually stumble upon what you write. Around 90% of my views now come from platform recommendations. It's no longer the old model where your reach started and ended with your existing followers.

Still, the biggest reason is this: after publishing across so many platforms, WeChat Official Accounts is the only one that still feels focused on writing itself, without too much noise. The editor is still frustrating to use, sure, though it now supports way more formats like articles, photo posts, video, audio, and livestreams.

## Why still run a personal site in the 21st century?

Mostly because life isn't just WeChat. There's a bigger world out there. On top of that, WeChat Official Accounts come with heavy moderation and tight limits on editing after publishing. Having my own little corner of the internet means I can write whatever I want, however I want.

For a while, I kept a lot of my writing in Notion, which is another viable route (see my earlier post: [What I Use Notion For, and What I Don't](/en/posts/how-i-use-notion-2022)). The downside is limited customization and no real subscription support. A personal site, on the other hand, lets you tweak things down to the pixel. I used to avoid it because it felt like too much hassle, but AI cleared away all those barriers. Building a website is pretty much the easiest programming project there is.

Cost-wise, aside from buying a personal domain, there's almost zero extra expense.

I build the static site with Hugo (free), host all the files in a GitHub repo (free), embed comments powered by GitHub Discussions (free), and deploy automatically on Cloudflare Pages (free). Add a domain name that costs about 10 RMB (roughly $1.50) a year, and you have a personal blog completely under your own control.

You can add plenty of fun extras too, like RSS support. I also built an automatic Telegram update notifier using Cloudflare Workers: whenever the blog updates, a Telegram bot pushes the post to a Telegram channel, giving readers a Telegram subscription option. The same general approach could easily extend to other channels, which I'll tinker with when I have time.

One thing worth highlighting: with this setup, all your writing lives locally on your own device. If you ever get tired of your current site, you can just publish it somewhere else using a different tool. The data belongs to you, stored in plain Markdown.

I used to worry that, unlike WeChat Official Accounts or Toutiao, an independent site wouldn't have built-in platform traffic. Honestly, there's no need to worry. As long as your content is good, full control over SEO plus the slow compounding of time will give your writing a much wider discovery path. The entire internet becomes your platform.

## My writing and publishing workflow

I've settled on a fairly simple, fixed workflow so I can stay focused on the actual writing.

![My writing and publishing workflow](/images/posts/writing-after-zhubai-closure/writing-workflow.webp)

First, everything is written in Markdown using Obsidian.

For WeChat Official Accounts, I use an Obsidian plugin called "Copy to WeChat" (复制到公众号). I pick a theme, copy, and paste straight into the WeChat editor. After that I barely tweak anything, except re-uploading the images. There are workarounds for that too, which I'll tinker with later.

You can check out the plugin here: https://sunboshi.tech/doc

For updating my personal site, I use another Obsidian plugin called "markdown export", which exports a finished note as a Markdown file along with its attachments. I just drop the exported files into my blog's code repository and let AI handle the rest based on rules I set up beforehand: creating the post file, generating metadata, compressing and replacing images, and updating the sitemap. Once you agree on the rules with AI and lock them in, that's all it takes. I wrote the workflow instructions right into the repo's README.

> The source repository for my personal site is completely open. You can check it out at https://github.com/houjoe0829/tinkering-joe-blog and let AI show you how to replicate it.
