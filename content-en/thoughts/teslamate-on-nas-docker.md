---
author: "Joe"
date: 2025-09-16T10:29:03+08:00
description: "Moved TeslaMate over to Docker on my NAS, saving on VPS costs while keeping automated calendar syncing intact."
draft: false
tags: ["Tech & Tinkering"]
title: ""
---

Moved TeslaMate completely over to Docker on my NAS.

Building on my previous setup in [Syncing Tesla Trips Seamlessly into My Calendar](/en/posts/tesla-calendar-integration-automation), running it on the NAS means I don't have to pay for a VPS anymore. Everything runs locally now, and I still get my driving logs (with anonymized data) showing up right in my calendar as accurate events I can scan at a glance.

Same workflow as before: Codex wrote the initial version of the code, and Claude 4 Sonnet in Cursor handled the fine-tuning.
