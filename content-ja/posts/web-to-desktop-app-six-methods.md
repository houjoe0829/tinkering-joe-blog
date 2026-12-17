---
title: "Webサイトをデスクトップアプリ化する6つの方法"
date: 2025-01-19T12:00:00+08:00
draft: false
description: "Chromeショートカット、MenubarX、Slidepadなど、Webツールをデスクトップアプリ化する6つの方法と、おすすめのWebツール一覧を紹介します。"
tags: ["ガジェットとソフト"]
author: "Joe"
---

ここ数ヶ月、Webサイトをデスクトップアプリに変える方法をいろいろ試してきました。

正直なところ、最近はWeb版だけで十分すぎるほど完成度の高いツールが増えていますし、そもそもWeb発のサービスも珍しくありません。flomo、Notion、Todoistなどがその代表です。

大量のブラウザタブの中から目的のタブを探すのが嫌になったのか、タブを行き来するのが煩わしくなったのか、あるいはわざわざ専用クライアントを入れるほどでもないアプリが多いからなのか。しかも、よくツッコミを入れられるElectronラッパーのアプリ（Notionなど）は確かにどんどん容量を食うようになっていて、そういう作りのWebアプリがますます増えています。

## まずは6つの方法の比較表から

| 方法 | 特徴 | 対応プラットフォーム |
|------|------|----------|
| **Chrome ショートカット** | デスクトップアプリを作成、完全無料 | Windows、Mac |
| **MenubarX** | メニューバーアプリを作成、いつでもすぐ呼び出せる | Macのみ、Setapp対応 |
| **Slidepad** | クイックウィンドウアプリを作成、ショートカットで呼び出し | Macのみ、Setapp対応 |
| **Vivaldi ブラウザ** | Webページをブラウザのサイドバーに追加 | Windows、Mac |
| **Unite 4** | 任意のサイトをデスクトップまたはメニューバーアプリ化 | Macのみ |
| **Station** | オールインワンのWebアプリ集約ツール | Windows、Mac、Linux |

## 1. Chrome でデスクトップアプリを作る

意外と知られていないのですが、Chromeには最初からこの機能が備わっていて、ワンクリックで好きなWebページをデスクトップアプリ化できます。しかも完全無料です。

![Chromeでデスクトップアプリを作成する手順1](/images/posts/web-to-desktop-app-six-methods/chrome-create-app-1.webp)

![Chromeでデスクトップアプリを作成する手順2](/images/posts/web-to-desktop-app-six-methods/chrome-create-app-2.webp)

ここで必ず「ウィンドウとして開く」にチェックを入れてください。そうしないと普通のブックマークと変わりません。

実はChromeのデスクトップアプリ一番のメリットは、作成したあともブラウザの拡張機能がそのまま使える点です。たとえばNotionをデスクトップアプリ化すれば、サードパーティ製のNotion向け拡張機能もいろいろ試せて、公式クライアントよりずっと強力になります。[Notion-enhancer](https://chrome.google.com/webstore/detail/notion-enhancer/dndcmiicjbkfcbpjincpefjkagflbbnl?utm_campaign=en&utm_source=en-et-na-us-oc-webstrhm&utm_medium=et)などがその一例です。

## 2. MenubarX でメニューバーアプリを作る

[MenubarX - A powerful Mac menu bar browser](https://menubarx.app/)

![MenubarXのアプリ画面](/images/posts/web-to-desktop-app-six-methods/menubarx-interface.webp)

中国の個人開発者が手がける製品で、現在も唯一使い続けている方法です。一番の理由はメニューバー常駐というアクセスの良さで、複数のUA（PC、スマホ、タブレット）の切り替えやカスタムサイズにも対応しています。DeepLやTwitterのようなちょっとしたツールにぴったりで、買い切りにも対応しています。

あわせて、無料のMacメニューバー管理ツールと一緒に使うとさらに快適になります：[Hidden Bar](https://github.com/dwarvesf/hidden)

## 3. Slidepad でクイックウィンドウアプリを作る

[Slidepad - A Slide Over browser on your Mac](https://slidepad.app/)

Slidepadは、いつでも呼び出せるクイックウィンドウを作れるアプリです。ちょっとしたメモやタスクの素早い入力にとても向いています。ショートカットキーや、画面の指定位置にマウスカーソルを動かすだけでサッと呼び出せて、使い終わったらすぐ消えてくれます。

![Slidepadのクイックウィンドウ](/images/posts/web-to-desktop-app-six-methods/slidepad-window.webp)

## 4. Vivaldi ブラウザでサイドバーアプリを作る

[Vivaldi | 高速でプライバシー重視、独自機能が充実したブラウザ](https://vivaldi.com/zh-hans/)

ずっと前の記事でも特におすすめしたVivaldiブラウザですが、カスタマイズ性が非常に高いChromiumベースのブラウザです。ただ最近はRSS、メール、カレンダーなどの機能が次々と追加されて少し重くなってきた印象があり、以前ほど好きではなくなりました。まあ、どれも自由にオフにできるのは救いです。

Vivaldiの大きな特徴のひとつが、Webページを自由に追加できるサイドバー（ウェブパネル）です。ブラウザの左右どちらかにサイドバーを開いて、既存のタブと並べて表示できます。ただ、モバイル表示（スマホモード）専用なので、PC上で一部のWebツールを表示・操作するときに少し扱いにくい場面があるのが小さな弱点です。たとえばNotionやWorkflowyでの編集などですね。

[Web Panels | Vivaldi Browser Help](https://help.vivaldi.com/desktop/panels/web-panels/)（公式の機能紹介とガイド）

![Vivaldiのサイドバー操作画面](/images/posts/web-to-desktop-app-six-methods/vivaldi-web-panel.webp)

## 5. Unite 4 でデスクトップ／メニューバーアプリを作る

[Unite for macOS](https://www.bzgapps.com/unite)

デスクトップアプリもメニューバーアプリも両方作れるツールです。唯一の欠点は少し値段が高いことですが、[Setapp](https://setapp.com/)にも収録されています。

![Uniteのデスクトップアプリモード](/images/posts/web-to-desktop-app-six-methods/unite-desktop-mode.webp)

デスクトップアプリモード

![Uniteのメニューバーアプリモード](/images/posts/web-to-desktop-app-six-methods/unite-menubar-mode.webp)

メニューバーアプリモード

## 6. Station でデスクトップアプリをまとめる

[Station • One app to rule them all](https://getstation.com/)

Stationは、Webアプリ向けに最適化された特注のマルチタブブラウザと考えるとわかりやすいです。たくさんのWebアプリを軽快に行き来できますが、パフォーマンス面はずっと課題のままです。それに、Webアプリを追加しすぎると結局ふつうのブラウザとあまり変わらなくなってしまいます。

![Stationの画面](/images/posts/web-to-desktop-app-six-methods/station-interface.webp)

## おすすめのWebツールは？

すべてのWebツールがデスクトップアプリ化に向いているわけではなく、頻繁にアクセスするツールだけが向いています。たとえば私の場合、月に一度くらいしか使わないオンライン画像圧縮ツールはブラウザのブックマークで十分ですが、よく使う翻訳ツールのDeepLはメニューバーに置いておくと便利です。

以下は私のお気に入りに入っている小さなツールたちです。Web版がとても使いやすく、それだけで十分足ります。

| ツール名 | リンク |
|---------|------|
| DeepL（超強力なWeb翻訳ツール） | https://www.deepl.com/translator |
| Google 翻訳 | https://translate.google.com/ |
| YouTube 動画ダウンロードツール | https://zh.savefrom.net/142/ |
| オンライン画像圧縮ツール（Squoosh） | https://squoosh.app/ |
| Notion（メモ・ドキュメントツール） | https://www.notion.so/ |
| flomo（カード型メモアプリ） | https://flomoapp.com/ |
| Telegram Web版 | https://telegram.org/ |
| Inoreader（RSSリーダー） | https://www.inoreader.com/ |
| GitMind（オンラインマインドマップ） | https://gitmind.com/ |
| Dida365 Web版（TickTickの中国版） | https://dida365.com/ |
| Radio Garden（世界のオンラインラジオ） | http://radio.garden/ |
| JustLaws（中国の法令検索ツール） | https://www.justlaws.cn/ |
| Webページのペイウォール解除ツール | https://www.removepaywall.com/ |
