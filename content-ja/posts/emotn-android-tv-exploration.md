---
author: "Joe"
date: 2021-11-24T12:00:00+08:00
description: "無料で広告なしのAndroid TVアプリストア「Emotn」と、中国製Android TVで各種ストリーミングアプリを入れて使うまでの記録です。"
draft: false
tags: ["ガジェットとソフト"]
title: "Emotnから始まった中国製Android TVいじり日記"
---

![Emotnストアの画面イメージ](/images/posts/emotn-android-tv-exploration/emotn-store.webp)

目次 ⬇️

## Emotnとは？

無料で広告なしのAndroid TV向けアプリストアです。しかもGoogleフレームワークが入っていないAndroid TVでも、YouTubeやNetflixなどをインストールできます。このストアを開いたとき、以前Xiaomi Mi Boxの国際版で正規のGoogle Playストアを開いたときのような錯覚を覚えて、テレビ周りをいじりたくなってしまいました。

[Emotn Store 公式ダウンロードページ](https://app.emotn.com/)

> 💡 Emotnは自分のAPKファイルをアップロードして、テレビ側でアカウント不要のまま「共有コード」を使って転送・インストールできます。とても便利です。

## Emotnのインストールはとても簡単

APKファイルをUSBメモリにダウンロードして、テレビに挿してインストールするだけです。ただ、私の使っているJMGO（堅果）のプロジェクターは標準のファイルマネージャーが動画と画像以外のファイルを認識してくれないので、USBメモリ内のAPKを開くためにESファイルエクスプローラーも入れる必要がありました。幸いJMGOには不明なアプリのインストール制限がなかったので、すんなりインストールできました。

[ESファイルエクスプローラー公式サイト](http://www.estrongs.com/)

## インストールしたアプリ

### まずはYouTube

私と妻はすでにYouTubeでチャンネルを登録して動画を見る習慣がすっかり定着しています。以前はXboxにアプリを入れてHDMI経由で再生していました。Xboxは正規のデバイスなので、基本的に心配はいりません。

ところが中国製のAndroid TVに入れると、奇妙なトラブルがいろいろ起きます。今回もYouTube TV版を入れてみたところ、どうしてもログインできず、クリックした瞬間に落ちてしまいました。最終的にはロシアの若手開発者が作ったと言われるSmart YouTube TVに切り替えて、無事に成功しました。広告なしで再生できるそうですが、私はYouTube Premiumに入っているのでそこは検証できていません。

[Smart YouTube TV ホームページ](https://smartyoutubetv.github.io/)

### Netflixは失敗

Netflixはデバイス要件が非常に厳しく、認証済みの機器でないと一般的なNetflix TV版はインストールできません。中国製テレビではまず無理です。Emotn内にある「Netflix for Pad」というバージョンが推奨されていますが、私のテレビリモコンとは相性があまり良くなく、リモコンで特定のエピソードを選んで再生できないなど細かい不満がありました。腹が立ってアンインストールしてしまいました。

> 更新（2021年12月7日）：ほかに良い選択肢がなかったので、Netflixを見るために結局Netflix for Pad版を使うことにしました。

### 虎牙TV（Huya TV）バージョン3.12.1

中国のライブ配信プラットフォーム「虎牙」のテレビ版で、以前からずっと保存しているバージョンです。新しいバージョンではコンテンツが大幅に削られてしまったため、このバージョン以前のものだけが完全版になっています。あとで失くさないように大切に取っておいています。

![虎牙TV版のサービス終了のお知らせ](/images/posts/emotn-android-tv-exploration/huya-tv-notice.webp)

> 更新（2021年12月4日）：虎牙TV版はサービスを終了しました。

### Bilibili（ビリビリ動画）バージョン1.6.2

虎牙TVと同じく、特定のバージョンでないと完全なコンテンツが見られません。

### 万能メディアプレイヤー「Kodi」

残念ながら、私のJMGOプロジェクターではKodiの最新版が正常に動きませんでした。その多機能さは他に類を見ないほどで、わざわざ専用のページまで作って深掘りする気満々だったのに、JMGOのシステムアップデートを待ってまた試すしかなさそうです。まったくもう。

[Kodi公式サイト](https://kodi.tv/)

Kodiを知るためにおすすめのYouTube動画（中国語）：
- [KODIとは？何ができるの？紹介と噂の検証](https://www.youtube.com/watch?v=XEHoepm-ivg)
- [KODIの正しい遊び方（再生リスト）](https://www.youtube.com/playlist?list=PLTI5d7Gwez7pdJ_S-AV1tDrFFdwRly_e4)

![Kodiの画面プレビュー](/images/posts/emotn-android-tv-exploration/kodi-interface.webp)

### 世界中の6,000以上のテレビライブ配信ソース

まずEmotn経由で「IPTV」というストリーミングクライアントをインストールし、GitHubの有志がメンテナンスしているライブ配信ソースのURLを追加しました。膨大な数のテレビ局が視聴できてお気に入り登録もできるので、一気に中国製テレビが国際派になった気分です。

ライブ配信ソースのGitHubリポジトリはこちら（チュートリアルやツールもあります）：
[https://github.com/imDazui/Tvlist-awesome-m3u-m3u8](https://github.com/imDazui/Tvlist-awesome-m3u-m3u8)

## 最後に：自宅のネットワーク環境（VPN・プロキシ）について

自宅ではR2Sのソフトウェアルーター（OpenWrt）＋ShadowSocksR PlusプラグインをXiaomiのルーターと組み合わせて使っています。パソコン、スマホ、ゲーム機、テレビボックスなど家中の機器からまとめてアクセスできるようにするのが主な目的です。説明すると少し長くなるので、私が参考にしたチュートリアルを貼っておきます。ご自身で少し調べていただく必要がありますが、また機会があれば別記事でまとめてみたいです。

ソフトウェアルーターについて学ぶのにおすすめのYouTube動画（中国語）：
- [要点まとめ！ソフトウェアルーターを買う前に知っておくべきこと](https://www.youtube.com/watch?v=NwJtD_JBfeI)
- [OpenWrt三大プラグイン検証！Clash・SSR Plus・Passwallの速度比較](https://www.youtube.com/watch?v=jwd7wvqcDYY)

利用しているプロキシ回線サービスはAgentNEOです。Netflixも視聴できて安定しています。リンク：[https://agneo.co/?rc=epng2diu](https://agneo.co/?rc=epng2diu)
