---
author: "Joe"
date: 2025-09-16T10:29:03+08:00
description: "TeslaMate を NAS の Docker に移行した記録。自動化によるカレンダー同期はそのまま維持している。"
draft: false
tags: ["ガジェットとソフト"]
title: ""
---

TeslaMate を NAS の Docker へ丸ごと引っ越し完了した。

以前まとめた[テスラの走行記録をカレンダーへシームレスに連携する](/ja/posts/tesla-calendar-integration-automation)仕組みをベースにしているので、NAS に移したことで VPS 代が浮いて完全ローカル運用になった。それでも車の走行記録（ぼかし処理済みのデータ）は、正確な予定としてカレンダー上で一目瞭然だ。

今回もいつも通り、まず Codex に初期バージョンのコードを書かせて、そのあと Cursor の Claude 4 Sonnet で微調整した。
