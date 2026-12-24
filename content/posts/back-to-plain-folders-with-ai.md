---
author: "Joe"
date: 2026-12-23T21:51:00+08:00
description: "当 AI 帮我们跨过格式门槛，文件不再被封闭软件绑架。把存储、展示与协作彻底分开后，最朴素的本地文件夹反而是最好的容器。"
draft: false
tags: ["AI 相关", "我有个想法！", "折腾软硬件"]
title: "有了 AI 之后，我把所有东西都存回了普通文件夹"
---

过去，软件绑架了我们的内容。

用大家最熟悉的 Office 三件套来举例就很明显，文字必须装进 Word，表格必须装进 Excel，每个软件都有自己封闭的格式。在 Word 文档里，你必须按照它支持的形态来添加内容，连常见的附件都没法直接放进去。

到了像 Notion 这样的云端生产力工具，走得更远，连文件怎么存放也一并接管了。你得完全适配 Notion 的规则，将各种数据以它支持的「页面」形式存在它的数据库里，Database 本质上也是「页面」。一旦遇到 Notion 不支持的格式，就没法方便地存取。

## 不用再惧怕文件和代码

以前普通人之所以依赖应用，是因为自己很难直接处理各种格式的文件。但现在有了 AI，创建、修改和处理都可以交给 Agent 来做，那我们就可以让内容数据按它本来该有的样子存着。

Markdown 是笔记，你也可以选择钟爱的 TXT。

CSV 是数据，或者使用更专业的 SQLite。

HTML、SVG 是视觉化表达的载体，可能是原型、设计稿、图示等等。

任务管理用 JSON 数据。

甚至，可以用最近很出名的 Three.js 来呈现你的 3D 物件，我们都不用理解背后的机制。

比如这是我前段时间做的一个自动同步游戏记录的[小插件](https://community.obsidian.md/plugins/gameeer)，里面有 JSON、图片、脚本…很多我看不懂的文件，全都放在一个单独的文件夹下，交给它去渲染就行。如果在以前，我肯定会纠结是用表格来记，还是每个游戏建一条笔记。现在，直接跳过这步，按心目中的效果来，还有脚本可以实现自动同步。

<a href="/images/posts/back-to-plain-folders-with-ai/gameeer-game-library.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/back-to-plain-folders-with-ai/gameeer-game-library.webp" alt="我的游戏记录" style="width: 1228px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>我的游戏记录</em>
</div>

## 文件夹，是最朴实的容器

等到数据回到它最原始的样子，不管是笔记、代码、数据表、图片还是网页，文件夹全都能原样装下，没有比它更实用的管理方式了。

而且，一旦像程序员对待代码仓库那样，把整个工作区直接放进普通文件夹，不再依赖某个软件的后台数据库，我们真正需要的就只剩「同步」了。这么看下来，网盘才是根本，一切又回到了电脑最朴实的文件系统里。

比如，现在我做一个项目，整个项目就是一个子文件夹。方案是一个 Markdown 文件，正文里直接引用本地的图片和附件。同一个文件夹里，还放着相关的数据源，以及用 HTML 做的设计稿。所有材料按原本的格式待在一起，网盘同步完，换台设备打开依然是完整的。

<a href="/images/posts/back-to-plain-folders-with-ai/folder-structure.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/back-to-plain-folders-with-ai/folder-structure.webp" alt="本地文件夹目录结构" style="width: 322px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

以前我也纠结过，到底是用 Wiki 那种页面树来组织内容，还是用父子文件夹。直到用久了才意识到，页面树面向的是「人类翻阅」，文件夹面向的是「数据和 AI」。之所以拿不定主意，是因为习惯了让存储迁就阅读界面。把存储和展示分开之后，答案就挺清楚了。

平时可以直接在文件夹里翻找，真需要更好的阅读和交互体验时，再让 AI 读取里面的数据，生成一个顺手的界面就行。

## 把思考过程与协作分开

聊到把文件都存回本地，经常会被问到同一个问题：那协作怎么办？我的做法是，不放弃协作，但不再让协作绑住思考的过程。

思考的过程就是本地的数据，把这份主权留在本地文件里，反而更能放开手脚。

实时在线文档，其实在悄悄消耗思考的自由。敲下第一行字就处于随时可能被别人看见的状态，潜意识里总要端着，但真正的思考往往要在本地来来回回纠结很多轮。更何况，真正需要多人实时协作的场景本来就很少。

我现在更习惯用「发布」来处理协作，就像代码的 Git 机制一样。

Git 的妙处，是把「草稿现场」和「交付结果」彻底隔开。写代码的人早就想明白了这件事：本地工作区可以一地鸡毛，可以试错十几次、推倒重来，没人需要看见这个过程。等真正跑通了、有了阶段性成果，再提交、再发布。在 AI 时代，不管懂不懂技术，我都很推荐学一下 Git，这大概是最有用的一个知识点了。

而且真要协作的时候，完全可以回到熟悉的 Notion 或者 Google 在线文档，一键把最终要分享的内容推送上去。也可以把 HTML 一键发成一个临时网页，协作的人不需要看到源文件，只需要打开浏览器就行。

## 回归文件夹

当思考、展示和协作彻底分开，软件就不再能绑架我们了。

文件负责存，AI 负责生产和加工，像 Obsidian 这样的工具，退回到一个顺手的窗口，随时可以换掉。所有沉淀下来的东西，都在这个最朴素的本地文件夹里。

这也是我现在这个文件夹，当下有 11998 个文件，总共 2.38 GB。

<a href="/images/posts/back-to-plain-folders-with-ai/mindcraft-folder-stats.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/back-to-plain-folders-with-ai/mindcraft-folder-stats.webp" alt="MindCraft 文件夹文件数与体积统计" style="width: 325px; max-width: 100%; margin: 1rem auto; display: block;" /></a>
