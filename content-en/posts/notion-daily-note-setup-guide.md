---
author: "Joe"
date: 2025-04-18T17:34:26+08:00
description: "How to set up an automated Daily Note workflow in Notion in three simple steps, plus a couple of quick tips for using it."
draft: false
tags: ["Tech & Tinkering"]
title: "Set Up Daily Notes in Notion in Three Steps"
---

My note-taking workflow lately relies heavily on Daily Notes. Most of how I use it is pretty standard: it's an easy place to dump half-formed thoughts and random clippings. If I have the energy, I'll organize them later with tags or backlinks. And if I'm feeling lazy, I'll skip organizing altogether and just treat it as a scratchpad for the day. That way I don't have to worry about filing things away while I'm writing, which takes a lot of the mental load off.

I do have one other use for it, though. Every day I jot down a few reminders tied to that specific day. Most importantly, my top three priorities for the day, plus small logistical notes like what I've already decided to eat for lunch. Just a few words is enough to cut down on distracting, repetitive little decisions.

I've tried all sorts of note apps recently, like Logseq, Obsidian, and Craft, and they all have built-in Daily Note support. Notion still doesn't. Still, I figured out you can pull it off in Notion with a simple workaround, and make it completely automated.

## Step 1: create a database

Start by creating a new Database on any page and name it Daily Note. I'd also recommend adding an icon, since an icon is much easier to spot at a glance than text alone.

![Create the Daily Note database](/images/posts/notion-daily-note-setup-guide/create-database.webp)

## Step 2: set up database automation

Here's where you'll find the entry point:

![Automation menu entry](/images/posts/notion-daily-note-setup-guide/automation-menu.webp)

Click it, select "New automation", and configure it like this. At midnight every day, it'll automatically create a new Page titled with that day's date.

- Set When (trigger) to: Every Day
- Set Do (action) to name the page with the date (you do this by typing @ and choosing Date triggered)

![Automation settings](/images/posts/notion-daily-note-setup-guide/automation-settings.webp)

## Step 3: add Daily Note to Home

This step is optional. You could also just favorite Daily Note so it stays at the top of your sidebar, though having it on Home feels a bit smoother.

First, turn on the Database Views widget in Home.

![Enable widgets](/images/posts/notion-daily-note-setup-guide/enable-widgets.webp)

Next, select your Daily Note database as the Source inside Database Views.

![Select database source](/images/posts/notion-daily-note-setup-guide/select-database.webp)

## A few quick tips

- Inside your Daily Note, you can type @now to drop in the current timestamp, which is handy for marking quick, fragmented notes.
- A lot of people like using tags to group scattered notes. In Notion, you can just use backlinks instead: create a dedicated Page for each topic, then type @ to link it whenever you want to file something under it.
