---
author: "Joe"
date: 2026-03-02T21:39:22+08:00
description: "Using a Git hook to automatically sync README and Spec docs from a repo to Notion, so both sides share up-to-date project context."
draft: false
tags: ["Vibe Coding"]
title: ""
---

Here's one way to keep context in sync between Notion and a GitHub repo.

First off, this is mainly for people who use both Notion and Claude Code.

I still stick to a doc-driven development habit: I maintain a README over the long run, and for key product modules I also keep separate Spec docs that map out the code logic and architecture, so I can review everything in plain language.

The catch is that product context ends up split between Notion and GitHub. After all, you can't shove every single project doc into the code repo. On top of that, Notion's built-in GitHub integration is limited to organization repos.

Honestly, this is the exact kind of job AI should just handle on its own.

So recently I put together a simple hook: whenever I make a commit, if it detects any new or updated README or Spec files in the repo, it automatically syncs them to the corresponding pages in Notion, managed inside a database. That way, both sides share most of the same context, and it actually stays up to date.
