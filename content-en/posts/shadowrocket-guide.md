---
title: "The Best-Value Proxy Setup: Shadowrocket"
date: 2024-11-12T12:00:00+08:00
draft: false
description: "A simple yet complete guide to Shadowrocket, walking through everything from buying the app to full configuration."
tags: ["Tech & Tinkering"]
author: "Joe"
---


> ⚠️ A few quick notes:
> - If you're not sure how to tweak proxy rules, just ask an AI to edit them for you. It's surprisingly reliable.
> - This guide is pretty brief and assumes you already know the basics of using a proxy to get around mainland China's internet restrictions.
> - Apple devices only. No Windows or Android support.
> - The whole setup boils down to two parts: a proxy client (Shadowrocket) + overseas proxy servers.
> - The best insurance is still subscribing to two different providers so you have a fallback. Of course, the more the better.
> - If you already use Quantumult X, check out [The Minimalist Proxy Setup: Quantumult X](/en/posts/quantumult-x-guide).

![Shadowrocket running on Mac](/images/posts/shadowrocket-guide/image1.webp)

## Why I recommend Shadowrocket

- One-time purchase of $2.99 (super cheap), and you can use it across your Apple devices.
- Buy it once, no subscription required.
- Works across the whole Apple ecosystem: `Mac`, `iPhone`, `iPad`, `Apple TV`, and more.
- The Mac app is basically the iPad version, but even after you close the window, it keeps running in the background.
- Configs work across all platforms. Server nodes and routing rules are managed separately, making it easy to add subscriptions from multiple proxy providers.
- The network traffic log is easy to read, and you can add your own custom rules straight from live requests. Honestly, it's even simpler than Quantumult X.

{{< link "https://apps.apple.com/hk/app/shadowrocket/id932747118" "Shadowrocket on the App Store" "One of the most popular proxy clients for iOS and macOS, supporting multiple protocols with straightforward configuration" >}}

## How to buy Shadowrocket

- You'll need a non-mainland China Apple ID to download it from the App Store.
- If you don't have one, Taobao (China's go-to online marketplace) usually has everything.
- You can also search on Google. Lately Taobao seems to have cracked down pretty hard on these listings, so they aren't always easy to find. Try a few different keywords.

## Recommended proxy providers

The app itself is just the client. To actually get online, you need to pair it with proxy servers.

The safest bet is to subscribe to two separate providers, or at least pick one that offers nodes across plenty of regions so you aren't putting all your eggs in one basket. Search around and you'll find tons of options. Here are three I recommend. I've personally been using WgetCloud and RenzheCloud for years.

<table style="display: table; width: 100%; table-layout: fixed; overflow-wrap: anywhere;">
  <thead>
    <tr><th scope="col" style="width: 7em;">Provider</th><th scope="col">Notes &amp; Referral Link</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>WgetCloud</td>
      <td>Rock-solid and fast, though pricier.<br><a href="https://invite.wgetcloud.ltd/auth/register?code=X2ysYn" target="_blank" rel="noopener noreferrer">https://invite.wgetcloud.ltd/auth/register?code=X2ysYn</a></td>
    </tr>
    <tr>
      <td>AgentNEO</td>
      <td>Middle of the pack, with decent line quality and value.<br><a href="https://niceneo.com/?rc=epng2diu" target="_blank" rel="noopener noreferrer">https://niceneo.com/?rc=epng2diu</a></td>
    </tr>
    <tr>
      <td>RenzheCloud</td>
      <td>Great value for money, though you'll need a non-China IP to open the site and purchase.<br><a href="https://renzhe.cloud/auth/register?code=ciDE" target="_blank" rel="noopener noreferrer">https://renzhe.cloud/auth/register?code=ciDE</a></td>
    </tr>
  </tbody>
</table>

Overall, I'd suggest starting with a one-month plan to test things out yourself. There are plenty of other providers out there too, so feel free to shop around.

## Step-by-step Shadowrocket setup

> 💡 In one sentence: add node subscriptions + set up a node group + import a config file

### (1) Add node subscriptions

Most major proxy providers offer a dedicated subscription link for Shadowrocket. Both WgetCloud and RenzheCloud mentioned above have one. Just log in and import it straight into Shadowrocket.

![Add subscription](/images/posts/shadowrocket-guide/image2.webp)

### (2) Import a config file

> ⚠️ After downloading or importing the config, remember to actually select and apply it.

Just go to add a config and paste in this download URL: [https://shadowrocket-rules-joe.pages.dev/shadowrocket-rules.conf](https://shadowrocket-rules-joe.pages.dev/shadowrocket-rules.conf)

> 💡 Side note: The source code for this rule set is hosted in my [GitHub repository](https://github.com/houjoe0829/shadowrocket-rules-joe). Feel free to fork or customize it however you like, no strings attached.

There are tons of shared Shadowrocket configs online if you want to search around. My own approach is to keep things as lean as possible:

- The entire rule set is generated and maintained with Cursor.
- Strip everything down to the essentials and delete anything unnecessary. The simpler the rules, the fewer mysterious network glitches you'll run into.
- Group nodes by region. This matters a lot, since it lets you route specific sites through specific regions, like Spotify or AI services.
- Each regional group runs automatic speed tests.
- Dedicated policy group for AI tools, already covering ChatGPT, Claude, Gemini, and more, with ongoing additions as the AI landscape evolves.
- Dedicated policy group for Social Channels.
- Dedicated policy group for overseas video conferencing.
- Separate policy groups for Apple and Microsoft, both set to Direct.
- The config supports auto-updates, so once downloaded you can refresh it manually anytime or turn on automatic config updates.

### (3) Enable node grouping

The goal here is to set up a single auto-tested node that pools every working server across all your providers, giving you much better reliability.

![Node grouping](/images/posts/shadowrocket-guide/image3.webp)

Go to Home > Global Routing > Group, turn on Simple Mode, and add a new group. If you leave the filter blank, it selects every node by default. I strongly recommend adding a filter, because providers often include non-working placeholder entries in their lists (especially info lines showing your remaining data quota), which can mess with routing.

Use this regex filter to exclude those junk entries (this step is genuinely important):

```plaintext
^(?!.*(流量 | 套餐 | 当前网址 | 海外用户)).*
```

![Filter settings](/images/posts/shadowrocket-guide/image4.webp)

### (4) Mac only: enable Force Route

> 💡 Only Mac users need to do this. iPhone and iPad users can skip straight past it.

By default, Shadowrocket on Mac only exposes an HTTP proxy port at `127.0.0.1:1082` and doesn't take over system-wide traffic. That means your browser will usually work fine, while non-browser command-line tools like Terminal or Claude Code won't go through the proxy at all, leaving you with region-not-supported errors and the like.

The fix is simple: open **Settings > Tunnel** and turn on "Force Route". Leave all the other toggles (Include All Networks, Include Local Networks, Include APNs, Include Cellular Services) alone.

### (5) A few small tweaks

- Under Global Routing, make sure to set the mode to "Config", otherwise you'll easily end up routing all traffic through the proxy globally.
- Turn on logging under "Data > Logging > Proxy" so that when something breaks, you can inspect the logs and add or remove rules accordingly.
- Turn on iCloud sync under "Data > iCloud".
- Turn on automatic config updates under "Settings > Update > Config", and remember to turn off notifications for it.
- Turn on subscription updates under "Settings > Update > Subscribe", enabling both "Update on Open" and "Auto Background Update".
