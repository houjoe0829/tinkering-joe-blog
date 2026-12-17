---
title: '最もシンプルなプロキシ構成：Quantumult X'
date: 2024-06-27T12:00:00+08:00
draft: false
description: "購入から設定までを一通り押さえた、シンプルで実用的な Quantumult X ガイドです。"
tags: ["ガジェットとソフト"]
author: "Joe"
---


> ⚠️ 注意：
> - この構成はプロキシを使った海外接続（いわゆる「科学上網」）の基本を知っている人向けなので、説明はかなり簡潔にしています
> - Apple 製デバイス専用で、Windows や Android には対応していません
> - 越境接続 ＝ プロキシアプリ（Quantumult X）＋ 海外回線
> - 一番の保険は、2 社の回線を契約しておくこと。リスク分散になります

![Mac 版の画面イメージ](/images/posts/quantumult-x-guide/image1.webp)

## Quantumult X をおすすめする理由

- Quantumult X は 7.99 ドルの買い切りで、Apple 製デバイス全般で使えます
- サブスクリプションではなく完全買い切りです
- `Mac`、`iPhone`、`iPad`、`Apple TV` など Apple 全デバイスに対応しています
- 見た目がおしゃれ、というのも理由のひとつかもしれません。まあ、この辺は完全に好みの問題ですが
- 設定ファイルは全プラットフォーム共通で、ノード（回線リソース）とプロキシルールを分けて管理できるため、複数プロバイダーのノード追加がとても簡単です
- 安定性が抜群です。これまで使った中では、Quantumult X > Stash > Shadowrocket の順でした
- ネットワーク通信のログ（パケット解析）が見やすく、通信状況を見ながら自分でルールを足すのも簡単です

[Quantumult X 公式ダウンロードリンク](https://apps.apple.com/ca/app/quantumult-x/id1443988620)

## Quantumult X の購入方法

- このアプリをダウンロードするには、中国本土以外の海外 Apple ID が必要です
- 持っていない場合は、何でも揃う淘宝（Taobao）で探すのが一番手っ取り早いです
- できれば Quantumult X 購入済みのアカウントを選ぶか、海外 ID を入手したうえで、業者経由で残高をチャージして購入するのがおすすめです

## おすすめの回線プロバイダー

アプリ自体はあくまでツールなので、実際に使うには海外回線（プロバイダー）と組み合わせる必要があります。

一番確実なのは 2 社契約しておくことですが、1 社だけでも多地域のノードを揃えているところを選べばリスクを分散できます。

<table style="display: table; width: 100%; table-layout: fixed; overflow-wrap: anywhere;">
  <thead>
    <tr><th scope="col" style="width: 7em;">サービス</th><th scope="col">特徴と招待リンク</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>WgetCloud</td>
      <td>安定していて高速ですが、価格はやや高めです。<br><a href="https://invite.wgetcloud.ltd/auth/register?code=X2ysYn" target="_blank" rel="noopener noreferrer">https://invite.wgetcloud.ltd/auth/register?code=X2ysYn</a></td>
    </tr>
    <tr>
      <td>AgentNEO</td>
      <td>中堅クラスで、回線品質とコスパのバランスが良好です。<br><a href="https://niceneo.com/?rc=epng2diu" target="_blank" rel="noopener noreferrer">https://niceneo.com/?rc=epng2diu</a></td>
    </tr>
    <tr>
      <td>RenzheCloud</td>
      <td>コスパが高めです。購入ページへのアクセスには海外 IP が必要になります。<br><a href="https://renzhe.cloud/auth/register?code=ciDE" target="_blank" rel="noopener noreferrer">https://renzhe.cloud/auth/register?code=ciDE</a></td>
    </tr>
  </tbody>
</table>

- 全体的には、まず 1 か月分だけ買って実際に試してみるのをおすすめします。WgetCloud と RenzheCloud はどちらも 3 年以上使っていますが、ネット上には他にもたくさん選択肢があるので、いろいろ探してみてください。

## おすすめの Quantumult X 設定

- **面倒な場合は、たいていのプロバイダーが用意している設定インポート機能を使えば、そのまま取り込んで使い始められます**
- 少しいじっても構わないという方は、私の設定ファイルをベースに調整してみてください。これまでの経験の積み重ねで、汎用性が高く仕上がっています。ファイルは下に置いてあります
- サンプルでは、特に広告ブロック系を含めて余計なルールをできるだけ削ぎ落としました。ルールが複雑になるほど、トラブル時のデバッグが大変になるからです
- 全ノードの自動速度測定にも対応しつつ、特定のノードを手動で選ぶこともできます
- ChatGPT、Claude、Gemini などの AI ツール向けに個別のポリシーを設定できます
- 複数のプロバイダーのノードをまとめて取り込み、地域ごとにグループ分けできます
- Spotify 用に専用のルートを分けてあります。一般的に香港ノードとは相性が悪いので注意してください
- Slack にも個別のルートを用意しているので、好きなノードを単独で選べます
- Apple と iCloud 関連の通信は Direct（直接接続）で処理しています

> ⬇️ 設定ファイルサンプル

![設定ファイルの例](/images/posts/quantumult-x-guide/image2.webp)

[設定ファイルをダウンロード](/conf/quantumult_20240722182237.conf)

- スクリーンショットのとおり、設定ファイル内の [server_remote] セクションをご自身のプロバイダーのリンクに差し替えてください。リンクはプロバイダー側が提供する「Quantumult X 用サブスクリプションリンク」を選びます
- 差し替えたら、リンクの先頭にある # 記号を削除してください。追加したプロバイダーの数だけ外します
- プロバイダーはいくつでも追加できます。テンプレートには 2 つ分入っているので、必要に応じて行をコピー＆ペーストしてください

## 注意点

- Quantumult X の設定で、モードを「ルール振り分け（Rule-based）」に変更するのを忘れないでください。デフォルトではすべての通信がプロキシ経由になっています
- 一度設定すれば永久に安泰、というわけではありません。あくまで手間を減らすための構成です
- 新しいプロバイダーのリンクを追加したら、「設定 ＞ ノードリソース ＞ すべて更新」を実行してください。更新しないと反映されません

## これまでに遭遇したトラブル

### （1）Quantumult X をオンにするとスマホの画面ミラーリングが使えない

「設定 ＞ その他の設定 ＞ VPN」から「互換性強化」をオンにすれば解決します。

### （2）定期的に Quantumult X を開く必要がある

バックグラウンドではうまく更新されないことがあるようです。通信の調子がおかしいと感じたら、一度アプリを開いて更新が終わるのを待ってみてください。

## 随時追記予定
