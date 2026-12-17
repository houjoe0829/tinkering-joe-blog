---
name: translate-joe-blog
description: 将 Joe 的中文博客文章（posts）、随思录（thoughts）或天空之眼（sky-eye）翻译为贴合其个人写作风格的英文和日文版本，写入 tinkering-joe-blog 的 content-en/ 与 content-ja/ 并做本地预览校验。适用于用户说「翻译这篇博客」「出个多语言版本」「加英文和日文版」「准备多语言」「调整博客翻译表达」时使用。
---
# 翻译 Joe 的博客为多语言版本（英 / 日）
本 Skill 专用于 `/Users/houjoe/Resilio/Mycodebase/tinkering-joe-blog` 的中译英、中译日后期翻译与持续迭代。
## 前置准备
1. 动手前先读取博客仓库的 `docs/specs/translation-guidelines.md`，获取最新的 16 个预定义标签三语对照表与已沉淀的译例。
2. 读取待翻译的中文源文件（`content/posts/<slug>.md`、`content/thoughts/<slug>.md` 或 `content/sky-eye/<slug>.md`），确认内容类型、情绪力度与结构。按首页时间线批量排查待翻译内容时，必须同时扫描 `posts`、`thoughts`、`sky-eye` 三个目录。
3. 检查 `content-en/` 与 `content-ja/` 下是否已有同 slug 文件或栏目页 `_index.md`。
## 风格底线与双语定调
- 护住中文原文的个人味道：保留短句呼吸感、口语转折、吐槽与泼冷水的力度、自嘲、单句成段与省略号留白。严禁把随性或带情绪的表达磨成客气中立的书面语，严禁强行拔高或加鸡汤收尾。
- 英文定调：轻松的个人专栏与博客随笔口语（接近 Substack 个人专栏），自然使用缩写（`I'm`、`didn't`、`can't`）、短句和口语插入语（`honestly`、`the thing is`、`well`）。同样禁止滥用长破折号（em-dash `—`），需要解释或停顿时用逗号、冒号或短句切分，避免明显的英文 AI 写作痕迹。英文正文小标题（H2 / H3 等）使用句首大写（Sentence case），仅大写句首单词与专有名词、产品名或缩写，不使用每个实词首字母大写的 Title Case。
- 日文按内容类型区分文体：
  - 正式博文（`posts`）与天空之眼（`sky-eye`）：温和克制的「です・ます体」，接近个人 note 专栏风格，用选词保留温度和锐度。
  - 随思录（`thoughts`）：更贴近自言自语和日常吐槽的常体（「だ・である」或自然口语收尾），保住即时感受的劲头。
## 中式表达与文化元素处理
1. 本土平台、公众人物与文化符号（如豆瓣、微信群、打工人、清明习俗，以及中文圈熟悉但外语读者未必认识的人名如「冯骥」）：保留专名，首次出现视篇幅轻带一句身份或语境说明（如 `Feng Ji (producer of *Black Myth: Wukong*)`），不用冗长注释打断节奏。
2. 地理、景点与食物类比：地名和食物首次出现用「拼音或汉字 + 一句画面感描述」；地方与生活类比保留画面骨架，不改成抽象形容。
3. 中式隐喻与反讽结构（如「把戏台搬到新地方」「地球上的蝼蚁」「好消息是……坏消息是……」）：在目标语言里找同等画面感与反讽力度的日常表达，不死抠字面。
4. 中英混排冷幽默：英文版靠短句节奏与重复结构接住包袱；日文版可保留原文英文短语以延续原味。
## 协作与写入流程
1. 展示初稿前不直接写入文件。先挑出原文中 2 到 4 处「最中文、最吃语气或含文化地理元素」的关键表达，简述处理思路，再附上完整的英文、日文初稿供作者快速把关。
2. 作者确认（或按反馈微调）后，再写入对应路径：
   - 英文：`content-en/posts/<slug>.md`、`content-en/thoughts/<slug>.md` 或 `content-en/sky-eye/<slug>.md`
   - 日文：`content-ja/posts/<slug>.md`、`content-ja/thoughts/<slug>.md` 或 `content-ja/sky-eye/<slug>.md`
3. Front Matter 保持与中文版完全一致的 `author`、`date`、`draft`，仅翻译 `title`、`description` 与 `tags`（Thought 的 `title` 保持 `""`；`tags` 必须严格取自 `docs/specs/translation-guidelines.md` 的三语对照表）。对于 `sky-eye`，还须原样保留 `thumbnail`、`panorama_image`、`coordinates`，并同步翻译 `location`（YAML 双引号内嵌引号须用 `\"` 转义，多段换行保持 `\n\n`，原文无 `tags` 时不擅自新增）。
4. 图片路径与 HTML 宽度样式沿用中文版，仅翻译 `alt` 文本和可见图注文字。
5. 写入后通过本地 Hugo 预览核验英文页、日文页、列表页的分段渲染，以及中、英、日三语页面之间的语言切换链接是否互通。
## 持续迭代约定
每次翻译过程中，如果作者纠正了某类语气、习惯表达，或新增了地名、食物、文化符号的定稿译法，在收尾时将可复用的译例补充进 `docs/specs/translation-guidelines.md`（若涉及流程或文体基调变化，再同步更新本 `SKILL.md`）。
