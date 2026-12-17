---
author: "Joe"
date: 2021-12-17T12:00:00+08:00
description: "1990年代の個人情報管理ツール「Ecco Pro」を掘り下げます。時代を先取りした設計を持ちながら、最後はMicrosoft Outlookに敗れたソフトウェアの記録です。"
draft: false
tags: ["ガジェットとソフト", "思いつき"]
title: "PIMツール「Ecco Pro」のソフトウェア考古学"
---


[「20年前のRoam」という一言に好奇心を刺激されました。](https://twitter.com/coolXiao/status/1471728963412463617?s=20)

## 基本的な紹介

- Eccoはカスタマイズ性の高い個人情報管理（PIM）ツールです。アウトラインをベースにしていて、それぞれが自分の仕事の進め方に合わせて使える、昔ながらのオールインワンツールでした。
- アウトライン型のツールとしては、Workflowy、幕布（中国のアウトライナーアプリ）、Roam Researchなどが挙げられます。
- 主なビューは3種類あります。電話帳ビュー、カレンダービュー、ノートパッドビューです。それぞれ複数同時に開くことができ、どのビューの項目も折りたたみ可能なアウトラインになります。各行はフォルダやカテゴリに割り当てられ、そのフォルダやカテゴリ自体が独立したビュー、テキストフィールド、ドロップダウンメニュー、カレンダーの日付（繰り返し設定を含む）、あるいは電話帳の項目として機能します。
- RoamやNotionの面影を感じます。設計が時代を先取りしていてカスタマイズ性も非常に高いのですが、そのぶん多くの初心者を困惑させてもいました。
- Ecco Proはもともとピート・ポラッシュ（Pete Polash）によって開発され、1993年に初リリースされました。当時これを取り上げた雑誌記事のタイトルは「ECCO: Your life as an outline」だったそうです（元記事のリンクは見つかりませんでした）。1997年に開発が終了しており、買収元のNetManage社は「無料のMicrosoft Outlookがこのソフトを殺した」と語っていたとされています。

![このインターフェース、本当に複雑ですね](/images/posts/ecco-pro-software-archaeology/complex-interface.webp)

![Ecco Proの画面例1](/images/posts/ecco-pro-software-archaeology/interface-example-1.webp)

![Ecco Proの画面例2](/images/posts/ecco-pro-software-archaeology/interface-example-2.webp)

## ユーザーの評価

> Ecco Proは1990年代に登場したソフトですが、明確なカテゴリに当てはまりません。PIMソフトなのか、いやノートアプリなのか、いやプロジェクト管理ツールなのか、アウトライナーなのか、あるいはオーガナイザーなのか。実際、Eccoはそのすべてであり、さらにそれ以上の機能を備えていました。おそらくそこがこのソフトの弱点でもあったのでしょう。カスタマイズ性があまりにも高く、ユーザー一人ひとりが自分のワークフローに合わせて作り込めるようになっていました。ソフトのほぼすべてを変更でき、好きな形で情報を表示できるのです。この徹底した柔軟さは、多くの新規ユーザーを尻込みさせました。何から手をつければいいのか分からず圧倒されてしまうからです。ただ、Eccoではビューのレイアウトをテンプレートファイルとして保存でき、熱狂的なファンたちがEccoフォーラムでそのテンプレートを共有していました。それが初心者の助けになっただけでなく、このプログラミングの傑作でどれだけのことができるのかを示すことにもなりました。

## 参考資料

{{<link "https://en.wikipedia.org/wiki/Ecco_Pro" "Ecco Pro - Wikipedia">}}

{{<link "https://gigaom.com/2004/11/18/memory_lane_ecc/" "Memory lane- Ecco Pro">}}
2004年に書かれたEcco Proの回顧記事です。中のリンクは多くが切れています。

{{<link "https://www.companionlink.com/blog/2019/01/an-ode-to-ecco-pro/" "An Ode to Ecco Pro">}}

{{<link "https://web.archive.org/web/20101127022547/http://www.pcworld.com/article/5909/netmanage_claims_outlook_killed_ecco_pro.html#" "NetManage Claims Outlook Killed Ecco Pro">}}
NetManage社が「OutlookがEcco Proを殺した」と主張した記事です。

{{<link "http://www.wordyard.com/2007/09/04/ecco-pro/" "Ecco Pro - back from the dead, again">}}
ファンが独自にプラグインを作って修正を続けていますが、Ecco Pro自体は一度もオープンソース化されていません。

{{<link "https://web.archive.org/web/20151108023536/http://creativeservices.us/wikipedia.html#" "Ecco Pro still alive at CompuSol">}}
Eccoコミュニティにまつわるさらなるエピソードです。

{{<link "https://medium.com/@rice.doug/ecco-pro-in-the-90s-outlook-not-so-good-a5542ee440d7" "90's Software from Today's Perspective">}}

{{<link "https://www.actionoutline.com/ecco-pro.php?ecco" "Replace Ecco Pro with ActionOutline">}}
代替ソフトのひとつ「ActionOutline」です。シンプルながら実用的なオーガナイザーで、ブラウザのようなインターフェース上で、あらゆる情報をツリー型のアウトラインに整理・保存できます。キーボードやマウスで項目を並べ替えたり、ブランチを切り取り・貼り付けしたり、項目の横にチェックやタグを付けたりできるほか、検索、印刷、外部ファイルへのエクスポート、Webやローカルファイルへのリンクにも対応しています。
