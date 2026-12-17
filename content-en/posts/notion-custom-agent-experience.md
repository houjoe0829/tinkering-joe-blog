---
title: "Got Rolled Into Notion Custom Agent Early Access"
date: 2026-01-26T00:56:25+08:00
draft: false
description: "First impressions from the Notion Custom Agent beta: scheduled changelog syncing and a custom support assistant in practice."
tags: ["AI"]
author: "Joe"
---

I'm not sure if it's because I recently searched for Notion Custom Agent and clicked into the official docs, but the very next day I got rolled into the beta.

These days I use Notion AI heavily, pretty much every day. I wrote more about my use cases and why in an earlier post, [What to Write with AI, and What Not To](/en/posts/what-to-write-with-ai-and-what-not). Its biggest advantage is still the context itself: all my past notes are already there, and all the new stuff lands there too, ready to be referenced freely.

That said, Notion AI itself still feels a bit stiff. You can customize its persona, sure, but only one at a time, and there's no way to set up reusable slash commands or shortcuts. It just isn't very flexible.

Custom Agent feels a bit like the concept of a Subagent. You can pre-configure a separate persona, permissions, context, model choice, and most importantly, how it gets triggered, such as:

- Chatting with it directly
- Mentioning it in a conversation (doesn't seem like `@` mentions work yet in this rollout)
- Running on a schedule
- Triggers tied to Notion updates
- Triggers tied to Slack

![Notion Custom Agent trigger configuration screen](/images/posts/notion-custom-agent-experience/CleanShot_2026-01-25_at_2353572x.webp)

## Right now, I have two use cases.

### First: a scheduled Custom Agent

Not all context originates inside Notion. Take product changelogs, for example. They're usually tied to code changes, maintained in the repo, and published on the product website. So I set up a scheduled Custom Agent that checks the website every day. Whenever there's something new, it automatically organizes it into the matching changelog Database. That way, Notion always has the latest product update context.

![Scheduled Custom Agent syncing product changelogs daily](/images/posts/notion-custom-agent-experience/CleanShot_2026-01-26_at_0005152x.webp)

### Second: a dedicated AI assistant

This one's more familiar, like my user reply assistant for Roam FM, which just follows a few simple response guidelines. The catch is that how accurate those replies are actually depends on the context synced by the first setup. Even though my product specs and ideas live in Notion, the most up-to-date changes happen in the codebase. The two live in separate worlds.

Once that context is bridged, though, the AI knows the exact latest version changes when drafting replies to users.

![Configuration for the Roam FM user reply assistant](/images/posts/notion-custom-agent-experience/CleanShot_2026-01-26_at_0006382x.webp)

## How do you create a Custom Agent?

Notion AI doesn't make you fill out a form or write a giant spec doc. Instead, you use AI to build AI: you just talk to it in natural language, and you can keep tweaking it as you go.

Honestly, the hardest part is asking yourself the existential question: what rules do I actually have that are worth turning into a system?

![Creating a Custom Agent through an AI conversation](/images/posts/notion-custom-agent-experience/e65057d2-e9d5-4896-9345-f1d58f31ba95.webp)

## What's still missing

- Still no access on mobile
- Can't mention it directly inside a chat yet, so it's either auto-triggered or a standalone conversation. Hopefully they'll fix this soon.

Still, Custom Agent feels too heavy. It works well for defining a full-blown "Bot," but unlike Skills or Commands, you can't easily drop it into your everyday workflow as a lightweight, specific "action."
