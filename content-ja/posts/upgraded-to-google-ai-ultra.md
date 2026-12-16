---
author: "Joe"
date: 2026-11-23T12:28:28+08:00
description: "Claude や OpenAI から Google AI Ultra へ切り替えた使い心地の比較、地域移行や決済まわりの試行錯誤、そして AI サブスクと個人ワークフローについての雑感。"
draft: false
tags: ["AI", "ガジェットとソフト"]
title: "Google AI をいろいろ触って、Ultra にアップグレードしました"
---

ここ二日ほど、ネット上では Google のモデルへの「絶賛」があふれています。みんな Claude アカウントの制約にずっと苦しめられていて、ようやく代わりになりそうな存在が現れたことにホッとしているのが伝わってきます。

私も一昨日の夜にまず Google AI Pro を試してみて、昨日そのまま月額 100 ドルの Ultra プランへ上げました。

今年のもう少し前までは、ほぼすべてを Claude Opus に任せていたのですが、10 月にアカウントが停止されてからは OpenAI の Sol モデルに乗り換えていました。

ただ、6.2 Sol が出てからは OpenAI に少しがっかりしています。トップ層でありながら、肝心の弱点が直っていなかったのです。デザインの審美眼の低さと、過剰設計の癖です。

X で見かけたある投稿の例がいちばんわかりやすいと思います。必要なものは全部揃っているのに見た目がよくない。そして不要なものまで「念のため」と詰め込まれている。しかもそのせいで別の問題も起きます。タスクにやたら時間がかかり、裏で何をしているのかわからないまま、何度も何度も同じところを叩き直している感じがするのです。

<a href="/images/posts/upgraded-to-google-ai-ultra/astra-defensive-design-example.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/astra-defensive-design-example.webp" alt="X ユーザー @10xmylife による実例" style="width: 787px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

<div style="text-align: center; color: #666; font-size: 0.9em; margin-top: -10px; margin-bottom: 20px;">
<em>X ユーザー @10xmylife による実例</em>
</div>

Google AI、特に Neon 4 の登場で、デザイン素人の私でも AI の出力を単なる「プロトタイプ」ではなく再び「デザイン」と呼べるようになりました。ようやく人前に出せるレベルです。

もっとも自分の体感としては、ネット上の高評価の多くは「Claude が使えないから」という事情も大きいはずです。純粋な実力で言えば、いまでも一番手は Claude Opus 5.5 です。審美眼が安定していて、やり取りも実務的で、とにかく手間がかからない。ただ選択肢がない状況なら、いまのところ Google AI の Neon 4 のほうが OpenAI の Sol より使いやすいです。特に文章表現は Opus や Sol より好みに近く、Sol の弱点だったデザイン面も補ってくれます。

では、その代償は何か。

Google AI は中国発行の Visa カード決済に対応しているので、自力で購入できる人は増えました。ただしネットワーク環境への要求は Claude 並みに厳しく、アカウント自体にもひと手間かかります。

最初の一歩はアカウントの地域設定をアメリカへ移すこと。この申請はだいたい一時間以内に通ります。

<a href="/images/posts/upgraded-to-google-ai-ultra/google-region-change-confirmation.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/google-region-change-confirmation.webp" alt="Google アカウント地域変更の確認通知" style="width: 567px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

移行が終わって購入画面へ進んだら、支払いプロファイルの選択を間違えないよう気をつけてください。地域を変更したことがある人は、アカウント内に複数の Payment profile が並んでいることが多いので、うっかり別の方を選ばないように。

<a href="/images/posts/upgraded-to-google-ai-ultra/google-select-payments-profile.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/google-select-payments-profile.webp" alt="Google 支払いプロファイルの選択画面" style="width: 367px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

実際に決済する前にも、ふたつ先に済ませておいたほうが安心です。ひとつはプロキシをグローバルモードにすること、もうひとつは本人確認を済ませておくこと。たいてい [payments.google.com](https://payments.google.com/) を開けば確認の案内が出てきます。

<a href="/images/posts/upgraded-to-google-ai-ultra/google-payments-verify-identity.webp" class="post-image-zoom" target="_blank" rel="noopener"><img src="/images/posts/upgraded-to-google-ai-ultra/google-payments-verify-identity.webp" alt="Google お支払いセンターの本人確認画面" style="width: 912px; max-width: 100%; margin: 1rem auto; display: block;" /></a>

課金については、ブラックフライデーの割引で Google AI Pro の年払いに切り替えた人を多く見かけましたが、正直あまりおすすめしません。たしかに Google のプランは AI 利用枠だけでなくクラウドストレージや YouTube まで付いてきて太っ腹です。けれど AI プロダクトはそもそも年払いに向きません。変化が速すぎるからです。半年前はみんな OpenAI の Codex を絶賛していたのを思い出してみてください。それに過去の動きを見ても、Google AI の供給の安定感はあまり高いとは言えません。

いずれにせよ、私のメイン AI はずっと入れ替わり続けています。組み合わせ方自体は変わっていなくて、トップ層モデルの大容量プラン（100 ドル）をひとつと、マルチモデル統合プラットフォームの小容量プラン（20 ドル）をひとつ。それが以前は Claude や OpenAI で、今は Google AI の番になっただけです。自分のローカルエージェント環境も各社の CLI に対応させ、Skill、Memory、コンテキスト連携、会話履歴の表示をそれぞれ切り離してあります。

OpenAI の次世代モデルにも引き続き期待していますが、やはり大事なのは同じこと。単一モデルへの依存をなるべく減らし、自分の手元に安定したアウトプット用ワークフローを築いておくことです。
