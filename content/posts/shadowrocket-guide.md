---
title: '性价比最高的科学上网方案：Shadowrocket'
date: 2024-11-12T12:00:00+08:00
draft: false
description: "一个简单但完整的 Shadowrocket 使用指南，从购买到配置的全过程详解。"
tags: ["折腾软硬件"]
author: "Joe"
---


> ⚠️ 注意：
> - 如果不知道怎么改规则，让 AI 改，很靠谱的
> - 这个方案更适合已经了解基本科学上网的人，写得比较简略
> - 此方案仅适配苹果系设备，不支持 Windows、Android
> - 科学上网 = 代理软件（Shadowrocket）+ 海外线路
> - 最强保险依然是，买两家线路，更抗风险，当然，越多越好
> - 有 QuantumltX 的可以看 [最简约的科学上网方案：Quantumlt X](/posts/quantumult-x-guide)

![Mac 界面效果](/images/posts/shadowrocket-guide/image1.webp)

## 为什么推荐 Shadowrocket

- 只需要购买一次，2.99 刀（超便宜），即可在 Apple 苹果系设备上使用
- 是买断制，不需要订阅
- 支持 `Mac`、`iPhone`、`iPad`、`Apple TV` 等苹果全系设备
- Mac 就是个 iPad 版本，但是关闭窗口，仍然可以运行在后台
- 配置全平台通用，节点线路资源和代理规则可分开管理，很方便添加多家机场节点
- 网络活动抓包很容易看懂，而且可以根据网络自己再添加不同的规则，比 QuantumultX 其实更简单

{{< link "https://apps.apple.com/hk/app/shadowrocket/id932747118" "Shadowrocket 官方下载链接" "iOS/macOS 平台最受欢迎的代理工具，支持多种协议，配置简单" >}}

## 如何购买 Shadowrocket

- 需要国外的 Apple ID 才可以下载这个代理工具
- 如果没有的话，万能的淘宝吧
- 另外也可以在 Google 搜索，我感觉最近淘宝封锁的厉害，不一定找得到，多试试不同关键词

## 关于机场服务推荐

软件只是代理工具，真正使用还搭配线路。

最强保险是买两家线路，或者一家机场，但有很多地区的线路节点那种，分摊风险，可以搜一搜，一大堆。下面推荐三家，其中 WgetCloud 和 RenzheCloud 我自己用了好几年。

<table style="display: table; width: 100%; table-layout: fixed; overflow-wrap: anywhere;">
  <thead>
    <tr><th scope="col" style="width: 7em;">服务</th><th scope="col">特点和邀请链接</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>WgetCloud</td>
      <td>稳定、速度快，价格更贵。<br><a href="https://invite.wgetcloud.ltd/auth/register?code=X2ysYn" target="_blank" rel="noopener noreferrer">https://invite.wgetcloud.ltd/auth/register?code=X2ysYn</a></td>
    </tr>
    <tr>
      <td>AgentNEO</td>
      <td>中间档位，线路质量和性价比都还可以。<br><a href="https://niceneo.com/?rc=epng2diu" target="_blank" rel="noopener noreferrer">https://niceneo.com/?rc=epng2diu</a></td>
    </tr>
    <tr>
      <td>RenzheCloud</td>
      <td>性价比较高，需要国外 IP 才能访问购买。<br><a href="https://renzhe.cloud/auth/register?code=ciDE" target="_blank" rel="noopener noreferrer">https://renzhe.cloud/auth/register?code=ciDE</a></td>
    </tr>
  </tbody>
</table>

整体而言，一般建议买一个月试一试，亲身体验一下，网上也有其他的很多，可以都找一找。

## 一步一步配置 Shadowrocket

> 💡 一句话就是：添加节点订阅 + 节点分组 + 配置文件

### （1）添加节点订阅

一般各大机场都会针对 Shadowrocket 出单独的订阅链接。上面提到的 WgetCloud 和 RenzheCloud 都有，登录后就可以直接导入到 Shadowrocket。

![添加订阅](/images/posts/shadowrocket-guide/image2.webp)

### （2）导入配置

> ⚠️ 下载或者导入配置之后记得选择使用该配置哦

直接在添加配置里输入这个粘贴这个下载链接即可：[https://shadowrocket-rules-joe.pages.dev/shadowrocket-rules.conf](https://shadowrocket-rules-joe.pages.dev/shadowrocket-rules.conf)

> 💡 补充说明：配置规则的源码托管在 [GitHub 仓库](https://github.com/houjoe0829/shadowrocket-rules-joe)，有兴趣的朋友可以基于此进行定制修改，无任何限制。

网上也有超级多 Shadowrocket 的配置分享，可以搜一搜，我自己的风格是尽可能简化：

- 整体规则用 Cursor 来生成和维护
- 尽可能简化规则，不必要的都删除掉，越简单越能减少网络玄学问题
- 为节点按地区分区，这很重要，这样方便特定网址走特定地区，比如 Spotify、AI 等
- 每个地区分组自动测速
- 为 AI 单独增加策略组，已经添加了 ChatGPT、Claude、Gemini 等 AI，并且随着 AI 发展会持续增加
- 为 Social Channel 增加了策略组
- 为海外视频会议单独设置了策略组
- Apple、微软也增加了单独的策略组，均 Direct
- 这个规则是带自动更新的，下载之后可以随时更新，或者开启自动配置更新

### （3）开启节点分组

这里的目标是设定一个全局测速的自动节点，可以汇总多家机场的所有可用节点，稳定性更强。

![节点分组](/images/posts/shadowrocket-guide/image3.webp)

在首页 - 全局路由 - 分组里，开启简单模式，增加分组之后，如果不改或者空着就会默认选中所有的节点，这里建议加上筛选，因为机场有些节点是不可用的，容易干扰，尤其是那些用来显示流量的。

筛选的正则表达式是这样的即可，主要排除一些无效节点（这个真的很重要哦）。

```plaintext
^(?!.*(流量 | 套餐 | 当前网址 | 海外用户)).*
```

![筛选设置](/images/posts/shadowrocket-guide/image4.webp)

### （4）Mac 专属：开启强制路由

> 💡 这一步仅 Mac 用户需要操作，iPhone 和 iPad 跳过即可

Mac 版 Shadowrocket 打开后，默认只在 `127.0.0.1:1082` 提供一个 HTTP 代理端口，不会接管系统流量。这意味着浏览器访问一般没有问题，但终端（Terminal）、Claude Code 等非浏览器的命令行工具，就不会走代理，会提示区域不支持之类的错误。

解决方法很简单：打开 **设置 - 隧道**，开启「强制路由」即可，其他选项（包括所有网络、包括本地网络、包括 APNs、包括蜂窝网络）都不需要动。

### （5）一些零碎设置

- 在全局路由里，一定要将代理设置为 "按配置"，不然很容易全局代理
- 建议开启日志，这样代理有问题的时候，可以基于日志增删规则，在 "数据 - 日志 - 代理"
- 建议开启 iCloud 同步，在 "数据 - iCloud"
- 建议开启自动更新，在 "设置 - 更新 - 配置" 里，但记得关闭提醒
- 建议开启订阅更新，在 "设置 - 更新 - 订阅" 里，开启打开时更新和自动后台更新