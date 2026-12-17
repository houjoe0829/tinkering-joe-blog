---
title: "Craft: A Niche Yet Unique Note-Taking App"
date: "2024-02-20T12:00:00+08:00"
description: "A closer look at Craft, a distinctive note-taking app, covering its strengths, drawbacks, and how it stacks up against Notion and Evernote."
draft: false
tags: ["Tech & Tinkering"]
author: "Joe"
---

{{< link "https://www.craft.do/" "Craft | Personal Space for Notes, Tasks, and Big Ideas" "A niche yet unique note-taking app" >}}

This post was originally written in Craft. You can [read the original here](https://www.craft.do/s/ObkasdnAiZtDfX).

On March 29, Craft.do shipped a major update adding support for attaching files of any format, bringing it one step closer to a mature note-taking app. I've already recommended it to several friends. Even while I was in the middle of writing this post, news broke on April 1 that the Craft team raised an $8 million Series A. Congrats to them.

Still, I think Craft is an underrated note-taking app that most people haven't even heard of yet, so I want to walk through it in detail.

## Why I chose Craft

![Craft interface showcase](/images/posts/craft-notes-app-review/craft-interface.webp)

- **Native client experience.** Craft is one of the few note-taking tools built around a native local client while still supporting real-time collaboration. If you use external storage, all of your data stays offline locally (with its official sync service, text is offline, though attachments aren't). After using Notion for a long time, the contrast is huge, especially after those two recent Notion outages.
- **Bi-directional linking.** It supports block-level backlinks and displays the surrounding context of each reference, making it much easier to see how ideas connect. Just as the early Roam Research founders predicted, bi-directional links are gradually becoming standard in note-taking apps.

- **The "every block has its own content" philosophy.** Any paragraph (block) can be turned into a new page to expand on an idea without breaking your original structure. It's super handy for fleshing out thoughts, and you can nest pages infinitely, Russian-doll style.
- **Both official sync and external storage.** If privacy matters to you, you can store everything locally so your data never touches Craft's servers. Or you can use its official sync service to share notes publicly, collaborate with others, or spin up a personal site. Bear only gives you the first option, and Notion only gives you the second.

![Storage options](/images/posts/craft-notes-app-review/storage-options.webp)

[1.3 - Craft update - Offline /iCloud storage & Search updates](https://www.craft.do/s/vu0kBsrwCYJQrn)

- **Instant link recognition into bookmark cards.** The link preview is generated client-side, without waiting on a server. Honestly, ever since Notion introduced quick link bookmarks, I've relied less and less on web clipping. For one, clipping fewer web pages means my notes are mostly things I actually wrote myself; for another, links always point to live, up-to-date pages. I've finally kicked my digital hoarding habit.
- **Handwriting support.** Not strictly a must-have, but I sometimes like sketching things out by hand inside my notes. Most dedicated handwriting apps don't support deep links, which means you can't reference handwritten notes from your main note app. I have to call out GoodNotes 5 and Notability here. Craft, on the other hand, supports Apple's native PencilKit handwriting.
- **Multi-tab support.** It supports multiple tabs on both Mac and iPad (on iPad it works through Split View within the app), and having several tabs open really speeds things up.

![Multi-tab support](/images/posts/craft-notes-app-review/multi-tab.webp)

- **Gorgeous design.** Maybe it's because it's native-first and built for the Apple ecosystem, but the overall design and typography look remarkably polished and easy on the eyes.
- **Great community and fast responses.** While using it, I've reported dozens of bugs and plenty of feature requests, and almost every single one got a reply. For a team of just 12 people to respond that fast genuinely makes me want to keep talking to them.

## Is Craft worth making your main note-taking app?

> Not necessarily. It's only worth it if it fits you. For me, it definitely is.

Why "not necessarily"?

For now, Craft is heavily tied to Apple devices, and it'll stay that way at least until the web version launches (possibly in April). The whole app was also born on iPad, with the Mac app ported over from iPad (though it's a pretty good port).

Craft's editing style takes a bit of getting used to. It feels quite different from typical note apps, so you can't just use it on autopilot. For example, clicking on the body text selects the whole block first rather than dropping your cursor in the middle of a sentence. Once you adjust, though, it stops being an issue.

Craft is also missing a few features you might care about:

- **No tables.** The team says tables are coming soon, but they'll be layout tables like in Evernote or Word, not database tables like in Notion or Airtable. If you rely heavily on Notion's databases, Craft isn't for you.
- **No table of contents.** You can use `@` to link directly to a specific block in the same document, so in theory you could build one manually, but there's no floating sidebar outline.
- **No trash bin.** This is the one thing I still can't wrap my head around. If you delete something by accident, it's genuinely gone. I've brought this up with the team plenty of times.
- **No tagging system.** The team has said tags are on the roadmap, so I'm looking forward to that. That said, the current folder and subfolder setup already works fine for me, and I mostly organize by linking notes together anyway.
- **No web clipper.** This is the one I care about the least. Copy and paste is enough for me, and for simple web pages I just drop in a bookmark link.

## How does Craft compare to Notion?

- Notion's strengths are its databases and web clipper, plus it runs pretty much everywhere: iOS, Android, Windows, Mac, and Web.
- Craft's main edge over Notion is its native local client experience. Losing internet doesn't phase it. Notion, by comparison, is pretty much crippled the moment you go offline.

## How does Craft compare to Evernote?

- Evernote is a very traditional note-taking app with the broadest platform coverage. Its web clipper is still its ace in the hole, and it supports both folders and tags.
- Craft offers modern ways to organize notes, like bi-directional links, block-level references, and nested documents, none of which Evernote has right now. On top of that, the newer Evernote client has become much more dependent on an internet connection; go offline, and it's basically crippled too.

## How to migrate your data

Whenever you switch tools, data migration is usually the biggest headache. Back when Notion first came out, it added Evernote `.enex` import early on, and later built full account-level migration using Evernote's API. Right now, Craft supports importing Markdown and TextBundle files. If you're already using Markdown, moving over is painless. If you're coming from Notion or Evernote, it's a lot more tedious.

My strategy is to skip a full migration altogether. I just copy and paste the notes I actually use frequently into Craft bit by bit, and take the opportunity to clear out the ones that don't really matter.

## Pricing and limits

[Craft - Pricing](https://www.craft.do/pricing)

The free plan only gives you 1,000 blocks and limits full-text search, so at this stage it's not particularly friendly to free users. Maybe that'll loosen up after this funding round, just like Notion did.

The paid plan unlocks everything for 28 RMB a month or 248 RMB a year. External storage is also a paid feature.

![Pricing plans](/images/posts/craft-notes-app-review/pricing.webp)

## Little design touches I can't get enough of

**① Two-finger tap on mobile to open search**

Once you learn this gesture, you won't want to live without it. You can pull up search instantly from any page.

**② Turning multiple paragraphs into a new page**

Think of it as an extension of drag-and-drop reordering: you can group several blocks together into a brand-new page in one go, which makes tidying up notes effortless.

**③ Sending content straight to task managers and other note apps**

![Quick share feature](/images/posts/craft-notes-app-review/quick-share.webp)

**④ Empty lines automatically disappear if you leave them blank**

This makes formatting so much faster. In other note apps, I'm constantly going back to delete stray blank lines.

That's just a tiny sample. Craft is a genuinely thoughtful piece of software. They ship updates almost every week, and good suggestions from the community often get picked up right away.

## A bit more on deep links

You can think of a deep link as a local address for a file. It works across iPhone, iPad, and Mac, letting you jump straight to a specific file or action without needing the internet.

Using Craft has changed a lot of my software habits. First, I try to keep more of my data local instead of depending too heavily on the cloud, to the point where I'm fine going offline on purpose. Second, I'd rather let specialized tools do specialized jobs instead of forcing one app to do everything. For instance, I don't use a note app for task management: the scratchpad data generated by managing tasks just dilutes the value of real notes, and it should be disposable once it's done. What I do want is for my tools to stay connected, and deep links are the glue that makes that happen.

- On Mac, tons of files and apps can generate deep links. You can even use a Mac tool called Hook to uncover hidden ones. For example, I found I can link straight to a specific book in Apple Books, or an Axure file (the prototyping tool product managers use), so whenever I stumble across that note, I can jump right back into reading the book.
- Connecting with Things 3: tasks stay in my task manager, and I paste the deep link of the relevant Craft note into Things 3 so I can hop back and forth seamlessly.
- Connecting with MindNode: mind maps stay in MindNode, and I paste the deep link of a specific mind map into my Craft document. One tap opens that exact mind map on iPhone, iPad, or Mac.
