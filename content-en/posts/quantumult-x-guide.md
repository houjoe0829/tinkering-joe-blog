---
title: 'The Simplest Proxy Setup: Quantumult X'
date: 2024-06-27T12:00:00+08:00
draft: false
description: "A simple yet complete guide to Quantumult X, walking through everything from buying the app to configuring it."
tags: ["Tech & Tinkering"]
author: "Joe"
---


> ⚠️ Note:
> - This guide is geared toward people who already know the basics of using proxies to access the open internet, so I'm keeping it brief
> - This setup only works on Apple devices, not Windows or Android
> - Getting past the firewall = a proxy app (Quantumult X) + overseas proxy servers
> - For maximum peace of mind, subscribe to two providers for better redundancy

![Quantumult X interface on Mac](/images/posts/quantumult-x-guide/image1.webp)

## Why I recommend Quantumult X

- Quantumult X is a one-time purchase of $7.99, and it works across all your Apple devices
- One-time buy, no subscription required
- Supports the whole Apple lineup: `Mac`, `iPhone`, `iPad`, `Apple TV`, and more
- It looks good, too, I guess, though that's mostly personal taste
- One config works across all platforms, and server resources are managed separately from routing rules, making it easy to add nodes from multiple proxy providers
- Rock-solid stability. Out of the ones I've tried: Quantumult X > Stash > Shadowrocket
- The network activity inspector is easy to read, and you can easily add custom rules based on what you see

[Quantumult X Official App Store Link](https://apps.apple.com/ca/app/quantumult-x/id1443988620)

## How to buy Quantumult X

- You'll need a non-mainland China Apple ID to download this app
- If you don't have one, Taobao (where you can literally find anything) is the easiest solution
- Try to get an account that already owns Quantumult X, or buy an overseas Apple ID and top it up through a seller to purchase the app yourself

## Proxy provider recommendations

The app itself is just the client. To actually use it, you need to pair it with proxy servers.

The safest bet is obviously to subscribe to two different providers, or at least one provider with nodes across plenty of regions to spread out the risk.

<table style="display: table; width: 100%; table-layout: fixed; overflow-wrap: anywhere;">
  <thead>
    <tr><th scope="col" style="width: 7em;">Service</th><th scope="col">Highlights and invite link</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>WgetCloud</td>
      <td>Stable, fast, on the pricier side.<br><a href="https://invite.wgetcloud.ltd/auth/register?code=X2ysYn" target="_blank" rel="noopener noreferrer">https://invite.wgetcloud.ltd/auth/register?code=X2ysYn</a></td>
    </tr>
    <tr>
      <td>AgentNEO</td>
      <td>Mid-tier option with decent line quality and value.<br><a href="https://niceneo.com/?rc=epng2diu" target="_blank" rel="noopener noreferrer">https://niceneo.com/?rc=epng2diu</a></td>
    </tr>
    <tr>
      <td>RenzheCloud</td>
      <td>Great value for money, though you'll need an overseas IP to access the site and sign up.<br><a href="https://renzhe.cloud/auth/register?code=ciDE" target="_blank" rel="noopener noreferrer">https://renzhe.cloud/auth/register?code=ciDE</a></td>
    </tr>
  </tbody>
</table>

- Overall, I'd suggest buying a single month first to try it out for yourself. I've been using both WgetCloud and RenzheCloud for over three years now, and there are plenty of other options online worth checking out too.

## My go-to Quantumult X config

- **If you don't want to fiddle with settings, most proxy providers offer a one-click config import that works right out of the box**
- If you don't mind tweaking a bit, feel free to start from my config file below. It's built from years of trial and error and handles more situations smoothly
- In this sample, I've stripped out unnecessary rules as much as possible, especially ad-blocking ones. The more complex the ruleset, the harder it is to debug
- Supports automatic speed testing across all nodes, as well as manually picking a specific one
- Includes dedicated routing policies for AI tools like ChatGPT, Claude, and Gemini
- Aggregates nodes from multiple proxy providers and groups them by region
- Includes a separate route for Spotify. Keep in mind it usually doesn't play well with Hong Kong nodes
- Includes a dedicated route for Slack so you can pick its node separately
- Apple and iCloud traffic is routed as Direct

> ⬇️ Sample config file

![Config file example](/images/posts/quantumult-x-guide/image2.webp)

[Download the config file](/conf/quantumult_20240722182237.conf)

- As shown in the screenshot, find the [server_remote] section in the config file and replace the URLs with your own subscription links. Make sure to copy the "Quantumult X subscription link" provided by your service
- After replacing them, remove the # symbol in front of each active link (one for each provider you add)
- You can add as many providers as you like. The template comes with two slots, and you can just copy and paste more lines

## Things to keep in mind

- Remember to switch the mode to rule-based routing in Quantumult X's settings. By default, it sends all traffic through the proxy
- There's no set-it-and-forget-it solution here; this just cuts down on the tinkering
- After adding a new provider link, go to Settings > Node Resources and tap Update All, otherwise the new nodes won't take effect

## Issues I've run into

### (1) Can't cast or mirror my phone screen when Quantumult X is on

Just go to Settings > Other Settings > VPN and turn on "Enhanced Compatibility."

### (2) You need to open Quantumult X every now and then

It seems it can't always refresh properly in the background. If your connection starts acting up, just open the app once and let it update.

## More to come
