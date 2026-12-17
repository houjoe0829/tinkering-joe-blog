---
title: "Actually, I'm a Customer Support Rep (Final Part)"
date: 2018-04-20T12:00:00+08:00
description: "A wrap-up of my customer support years three years later, sharing lessons on workflows, systematic thinking, and day-to-day operations."
draft: false
tags: ["Work Reflections"]
author: "Joe"
---

Someone on Zhihu (a Chinese Q&A platform) came across an article I wrote three years ago, [Actually, I'm a Customer Support Rep](/en/posts/my-life-as-customer-service). It's been so long since then. After replying to their comment, I suddenly felt like I had a lot more to say. Since I've already moved on from that role, I might as well write this as a final wrap-up. Just some casual thoughts, take them for what they're worth.

> Work context: customer support for a utility software product; support took up about half of my daily workload; no heavy call-center operations involved.

## Customer support is a process-driven job

There's one rule I stuck to while doing customer support: **if a task doesn't have a workflow, you need to create one. A workflow consists of handling steps and decision-making principles.** For example, about 90% of the issues users run into every day are actually known problems. All the past cases you've accumulated can be distilled into fixed workflows and reply templates, letting the process handle as much as possible so you make fewer ad-hoc decisions.

Support reps deal with a huge volume of repetitive tickets every single day. Without fixed workflows, making decisions nonstop magnifies human error and drags down efficiency. The time difference between replying to a user email with a template versus crafting every single word from scratch is massive.

> "Sharpening the axe doesn't delay the work of cutting wood."

For the parts that do require judgment calls, you can set principles in advance to keep things on track. At the very least, reps should know the basic information they need before replying, as well as the bottom lines and tone expected for each channel: what must be done, and what must never be done. Put these into a checklist and keep refining it.

Both the handling steps and decision-making principles need to be reinforced repeatedly in training and regular meetings. Whenever a good real-world case comes up, use it as a teaching moment until the whole team is on the same page. Writing every workflow down is the necessary starting point. Inconsistent messaging and chaotic processes are the last things users want to see.

Zooming out a bit, my daily job was to keep the entire customer support system running smoothly, from the foundational setup (the hardware) to the team's service mindset (the software). Back when I was in that role, I kept a big mind map right on my desktop mapping out the whole support system, and I kept updating it after every team discussion.

If you're curious about that mind map approach, I wrote about it in another post: [https://zhuanlan.zhihu.com/p/35277679](https://zhuanlan.zhihu.com/p/35277679)

## Expanding the boundaries of support before users even reach out

Customer support is undeniably passive by nature. You wait for users to contact you, and sometimes you're basically waiting for product bugs to show up. Even in a passive setup, though, you can go on the offense. In a 2017 user survey we ran, excluding phone calls, web search was still the number one way users looked for help. That makes intervening in search results a classic "important but not urgent" Quadrant II task. You can pull the top 10 most common issues from daily ticket data, search for them on Baidu from a user's perspective, and make sure the right answers show up where users will actually see them.

A more proactive mindset starts with mapping out every place users might encounter us. They ask questions on Baidu Zhidao and Zhihu, and some find us through app stores. Looking at all those touchpoints through a cost lens, we can either step in directly with helpful content or add clear contact channels so frustrated users have somewhere to turn.

Running your own forum or using a third-party community tool is another way to let users help themselves or each other before they ever reach support, cutting down on incoming tickets. This might sound like it contradicts the previous paragraph. In reality, we both want users to find us and don't want them to have to find us. One side is about satisfaction, the other is about cost, and those two forces will keep pulling against each other for a long time in customer support.

Support's boundaries can also extend into product development itself, like building self-diagnostic features into the software so help appears right where a common issue happens.

## The most important support mindset: closing the loop

This is the simplest principle, and also the most effective. In one sentence: "Where a problem comes from, that's where it needs to return."

- A user submits a problem. Some can be solved right away; others require asking for more details.
- Once we have enough information, some can be solved right away; others need to be escalated to the engineering team.
- After syncing with engineering and confirming the issue, some can be solved right away, some have to wait for a product update, and some simply can't be solved.
- Once the product update ships, we need to notify those users whenever possible. **Higher user satisfaction and loyalty come directly from this kind of closed-loop accountability.**
- For problems that can't be solved, we still need to give a proper response, both in attitude and with a clear explanation of why.

Every issue has to make its way back to the user in the end, transformed into an answer of some kind, even if a long time has passed.

![Closed-loop principle diagram](/images/posts/my-life-as-customer-service-final/image-0.webp)

## Meeting SLA commitments by using systems to counter human inertia

Every product's support team makes promises about response times, like one business day for free users or 30 minutes during business hours for VIP users. To actually deliver on those promises, relying on team members' self-discipline or even strict company penalties isn't enough. Just like blockchain solves trust in transactions technically by assuming you can't trust anyone, designing a system to hit SLA targets also has to start from the assumption that you can't rely on any individual team member's goodwill. Of course, that's just a working assumption for system design.

This is where a unified platform becomes critical. Users reach out through all kinds of channels, so pulling all messages and data into a single customer service platform is step one of systematizing the work. Plenty of tools on the market can do this, and the core idea comes down to two perspectives. From the rep's perspective, there's a system-sorted, well-tuned "queue" so they can work through tickets calmly in order, with the queue order tied directly to SLA commitments and even color-coded by priority and status. From the manager's perspective, there's a real-time dashboard showing the status of all pending tasks, with the level of detail adjusted to fit the team.

## The funnel principle: balancing satisfaction and cost

As I mentioned earlier, customer support is all about balancing cost and satisfaction. Whenever I explain this, I like to use an extreme example. If we had infinite energy and unlimited staff, the ideal way to solve any user's problem would be to stand right next to them and fix it by hand. Obviously, that's never going to happen.

To strike the right balance between cost and satisfaction, we first map out the full path a user takes to reach us (using the longest path as a reference), then apply the "funnel" principle to guide decisions and hit a target metric. How well each stage filters out tickets depends on how effectively the previous step solved the issue and how easy it is to find an answer at the current step. The best answer is always the one that shows up right at the moment the problem occurs.

![Funnel principle diagram](/images/posts/my-life-as-customer-service-final/image-1.webp)

The metrics I hit in my previous job had some blind spots. Because we lacked proper data tracking, I could only focus on the final first-contact resolution rate. If you track data cleanly at every step, you can manage each stage of the funnel much more effectively, keeping satisfaction high while keeping costs low.

## Data mining: finding the black holes in satisfaction

Data mining also depends on having a unified platform. Once all your data is in one place, you can slice it at finer levels to uncover what's actually going on. For instance, when I saw satisfaction scores drop in the past, I'd first break down satisfaction by issue category, and then break each category down by platform. That usually pointed straight to the biggest factor dragging scores down. Once the slice is narrow enough, you can just read through the actual user comments in that bucket to spot concrete problems. That's a super simple example; real data mining can go much further, and I'll write a separate post on it once I've built up more experience.

## Viewing customer support as part of the full customer journey

At the end of the day, a company's goal is still maximizing profit. Measuring support purely by satisfaction is only one angle. We can look at support within the entire customer purchasing journey, especially for B2B products. Placing support inside the bigger picture helps you decide what to prioritize from a profit-maximization standpoint, such as how service levels should differ between enterprise accounts and smaller customers.

![Customer purchasing journey diagram](/images/posts/my-life-as-customer-service-final/image-2.webp)

## Keeping communication open with the engineering team

At the end of the day, the product is still the engineering team's creation. If you want to handle product issues proactively, you need an active communication channel with the developers, and honestly, they care a lot about user feedback too. On the release side, pre-launch syncs let the support team prepare in advance for upcoming changes, especially known issues. On the feedback side, a solid user feedback report gives engineers a clear picture of what users care about and what's driving them crazy. To keep things smooth, it's worth making cross-team syncs a recurring meeting.

Good working relationships also pay off during emergencies, especially when a major product bug hits. During my time in the role, we ran into urgent incidents on both the ops and product sides. Being able to reach the responsible team directly right away is the only way to minimize the fallout.

The same logic applies to other departments too. As the front line talking to users, support ends up dealing with the fallout of almost anything the company does that affects users, so having reliable communication channels across teams matters a lot.

## Regular support surveys to guide improvements

What started as a gimmick in the early days, WeChat customer support, has quietly become a standard channel for tons of companies. In our 2017 support survey, user acceptance of WeChat support had already surpassed phone support to some extent. Combined with Weibo's notoriously messy API, a social media channel that could have been a serious contender ended up losing out to WeChat. That meant we needed to put more energy into optimizing our WeChat support.

Chatting with industry peers also made something clear: fewer and fewer people want to deal with long-winded emails. They prefer short, back-and-forth chats, what people call "Conversation is the future of Customer Support." As user habits shift with the times, regular surveys help you steer your service improvements in the right direction.

## Learning from other companies: everyone has something to teach you

I've always felt that customer support is a strangely quiet industry. In the three or four years I worked in it, outside of salespeople pitching support software, I barely heard any voices from peers. Still, every company's support setup reflects its own thinking, and we should stay humble and study what others are doing. You can test their support as a regular user, inspect network traffic to see what tools they're running under the hood, or even chat up their reps to connect with the people running things behind the scenes. I personally tested the customer support of a lot of internet products and saved them as case studies.

<div style="display: flex; justify-content: center;">
<img src="/images/posts/my-life-as-customer-service-final/image-3.webp" alt="Learning from other companies diagram" width="50%" />
</div>

## Watching out for team stability in a department full of negativity

Every single day, countless users reach out to us across all channels. We hear complaints, accusations, and even outright verbal abuse. Sure, there are compliments too, but angry people are much more likely to speak up. I've always felt that support reps are in the most vulnerable position: when an angry user shows up, they can't talk back, otherwise the complaint instantly shifts from the product to a personal attack. Looking at it from the other side, how someone treats a support rep who can't fight back says a lot about their character. Anyway, that's a tangent. Back to the team itself: dealing with that much negativity every day really does require timely communication and emotional outlets.

First, while we encourage empathy, if reps can't separate a user's anger at the product from a personal attack on their service, negativity piles up fast and leads to burnout or overreactions. Making that distinction needs to be a shared understanding on the team. Second, regular one-on-ones within the team have to be non-negotiable, so you can stay on top of how everyone is actually feeling and what they're struggling with.

## One thing left unfinished: semantic analysis of user feedback

These days, users have way too many places to voice their opinions. Even if we guide them into our own feedback system inside the product, plenty of users still go to Weibo, app stores, or Zhihu to vent. A lot of those complaints don't even need a direct reply; the key is collecting them. For this kind of unsolicited feedback, I always hoped we could use scrapers or other tools to pull it into a database, clean it up, run semantic analysis, and tag it into categories. That would give us a much richer, clearer picture of user sentiment, and maybe even help us catch new product issues early.

I've already seen a few companies abroad offering this kind of service, though I haven't spotted any in China yet.

This wrap-up is pretty rough, and honestly every section could be unpacked much further. Time is limited, though, so I hope these notes come in handy now and then for those of you working in customer support.
