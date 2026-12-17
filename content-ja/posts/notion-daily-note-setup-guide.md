---
author: "Joe"
date: 2025-04-18T17:34:26+08:00
description: "Notion のオートメーション機能を使って、毎日のノートを自動生成する Daily Note の設定手順と使い方のコツを紹介します。"
draft: false
tags: ["ガジェットとソフト"]
title: "3 ステップで Notion に Daily Note 機能を作る方法"
---

最近のノート運用は、かなり Daily Note に頼っています。基本的な使い方はよくあるものと同じで、まだ形になっていない思いつきや資料を気軽に放り込む場所です。気力があるときはタグや双方向リンクで後からまとめますし、面倒なときは整理自体をあきらめて、その日の下書き箱として割り切ることもあります。書く瞬間に「どこへ分類しよう」と考えずに済むので、頭の負担がぐっと減ります。

ただ、私にはもう一つ使い方があります。その日に関係するちょっとした予定メモを書き留めておくことです。一番大事なのは「今日やるべき最重要タスク 3 つ」で、ほかにも「お昼は何を食べるか決まっている」といった細かな予定を数文字だけメモしておきます。こうしておくと、気を散らす細かな判断を何度も繰り返さずに済みます。

最近は Logseq や Obsidian、Craft といったいろいろなノートアプリを使ってきましたが、どれも公式で Daily Note に対応しています。一方、Notion にはまだその機能がありません。それでも少し工夫すれば Notion でも代用できて、しかも完全に自動化できることがわかりました。

## ステップ 1：Database を新規作成する

まずは任意のページに新しい Database を作り、名前を「Daily Note」にします。アイコンも付けておくのがおすすめです。文字の名前だけよりも、アイコンのほうがパッと見で判別しやすいからです。

![Daily Note データベースの作成](/images/posts/notion-daily-note-setup-guide/create-database.webp)

## ステップ 2：Database のオートメーションを設定する

設定の入口はこちらです。

![オートメーションメニューの入口](/images/posts/notion-daily-note-setup-guide/automation-menu.webp)

クリックしたら「New automation」を選び、次のように設定するだけで完了です。これで毎日 0 時に、その日の日付がタイトルになった新しい Page が自動で作成されます。

- When（トリガー）の設定：Every Day
- Do（アクション）の設定：ページ名を日付にする（実際には @ を入力して Date triggered を選びます）

![オートメーションの設定画面](/images/posts/notion-daily-note-setup-guide/automation-settings.webp)

## ステップ 3：Daily Note を Home に配置する

このステップは必須ではありません。Daily Note をお気に入りに入れてサイドバーの一番上に置いておくだけでも使えますが、Home に出しておいたほうが使い勝手が少しスムーズです。

まず、Home で Database Views の Widgets（ウィジェット）をオンにします。

![Widgets を有効にする](/images/posts/notion-daily-note-setup-guide/enable-widgets.webp)

次に、Database Views の中でデータベースの参照元（Source）を選択します。

![データベースの参照元を選択](/images/posts/notion-daily-note-setup-guide/select-database.webp)

## ちょっとした使い方のコツ

- Daily Note の中では、@now と打つと現在時刻を挿入できるので、断片的なメモのタイムスタンプに便利です。
- 細かなメモの整理にタグを使う人も多いですが、Notion では双方向リンクをそのまま使うのが手軽です。テーマごとに同名の Page を作っておき、整理したいときに @ で関連づけるだけで済みます。
