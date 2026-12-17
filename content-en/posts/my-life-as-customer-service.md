---
title: "Actually, I'm a Customer Support Rep"
date: "2015-05-08T12:00:00+08:00"
description: "Notes and reflections from working as a customer support rep for an internet product, on how to actually understand and solve user problems."
tags: ["Work Reflections"]
author: "Joe"
draft: false
---

Like some of my earlier posts, this is another piece written on a whim. I was putting together an onboarding guide for new teammates, and somewhere in the middle of organizing it, I felt the urge to write up a work summary. Honestly, all this time, I've really just been a customer support rep.

Come to think of it, there's a huge gap between how most people picture "customer service" and how we experience it ourselves. It's almost identical to the gap between how a user describes a bug and how we understand it: two totally different pictures colliding over the exact same label. I can't even tell my family that my job is customer support, because their stereotype of the role would wipe out all the pride they've built up over the years: "My kid moved away just to do customer service. What a disappointment!"

Setting those worries aside, though, if you're doing customer support for an internet product, the first two things you have to master are deep familiarity with the product and clear logical thinking. The first keeps you sharp at spotting problems and sizing up the full picture; the second helps you carve a clear line of thought out of chaos and solve things step by step.

## How to understand a problem accurately: rarely do users know what actually happened

What users are best at is giving a bare-bones description of their current state that barely helps solve the issue, and half the time it's mostly just venting. So we're counselors first, and customer support second. Given how most users understand a product, very few can clearly explain what went wrong on their own. Once we've listened carefully, "asking better questions" becomes the next big challenge. That's where the classic "5W1H" framework comes in: when, who, where, how, what happened, and why?

![5W1H analysis framework](/images/posts/my-life-as-customer-service/5w1h-analysis.webp)

**Applied to a software product, "5W1H" turns into this:** at what time, on what network, on what device and OS version, on which version of the product, what actions did you take right before you saw what exact error message?

I'd recommend [*Asking the Right Questions*](http://book.douban.com/subject/1504957/) here. The reason is right there in the title.

On top of that, even when a user answers accurately, the closer you get to seeing the issue firsthand, the less information gets lost in translation. In terms of usefulness: watching the bug happen in person > screen recording or remote viewing > screenshots and activity logs > text or voice descriptions.

## How to diagnose and solve a problem: does restarting your computer really fix half of all issues?

![Restarting your computer to fix issues](/images/posts/my-life-as-customer-service/restart-computer.webp)

"Restarting your computer fixes more than half of all problems." Sure, that line is exaggerated, yet it captures a core troubleshooting mindset in customer support. Plenty of software issues are just random hiccups in how a computer or phone is running. Quitting and reopening the app, or rebooting the device outright, rules out those one-off glitches so you don't waste time chasing ghosts. Honestly, it's an essential everyday skill for using software too.

Right next to restarting is another must-do: make sure both the app and the operating system are updated to the latest version. That cuts down on noise from old bugs, and it keeps engineers from latching onto "you're on an old version" as an excuse when you escalate the issue.

Once those baseline checks are done and you've understood the user's issue accurately, the next part feels a lot like writing a college paper. Support has to form one or more hypotheses. Just think of that cheesy stock line you've probably received before: "Based on your feedback, we suspect the issue may be..." How accurate your hypotheses are scales directly with your troubleshooting experience and how well you know the product.

Whenever the word "experience" comes up, I think back to the two schools of thought from my college management class: scientific management and empirical management. "Experience" is a complex kind of accumulated judgment. As a support rep, you can take key cases, analyze them carefully like an empiricist, and map out a decision tree for diagnosing issues. That decision tree then becomes a scientific method anyone else can follow, turning experience into "science." Indirectly, that also shows the two schools aren't really opposites at all. Anyway, I'm getting off track.

Once you have a hypothesis, you go back and forth with the user to gather more info, verify it, and then hand over a known solution.

## How to debug an unknown issue: a bug can definitely be reproduced

> Rules for handling issues: 1. Every bug can be reproduced. 2. If a bug can't be reproduced, see Rule 1.

Speaking boldly as a non-technical person, the programmer's world is a world of strict logic. Everything in it follows clear cause and effect, software bugs included, and support works alongside engineers to track down the root cause of every bug. Of course, if you'd like to explore a world that doesn't necessarily run on cause and effect, you can check out this article on Guokr (a Chinese popular science site), ["Why Do Souls Exist in the World?"](http://www.guokr.com/article/372530/).

If I had to sum up my current understanding of reproducing a bug in one sentence: use the method of controlling variables, run through possible scenarios with simple QA (Quality Assurance) tests, narrow down the scope, then control variables again, test the remaining scenarios, and repeat until you reproduce the issue. (I'm not a professional QA engineer, so feel free to roast my take.)

Now here's the real question: why do we need to reproduce the bug? The cause and effect is simple: engineers say they can only fix a bug they can reproduce. Makes a lot of sense, doesn't it?

## How to write a good solution: teach a man to fish

When I first started doing customer support, I dutifully wrote up a solution template for every new issue I ran into and shared it with the team, assuming everyone else could just plug and play. Later I realized that almost every teammate had their own set of templates anyway. One day it finally clicked: a truly useful template shouldn't just contain the fix, it also has to include the diagnostic logic behind it. Otherwise, nobody else knows which scenario the fix actually fits, or why it works.

Individual solutions are explicit thoughts sitting on the surface of our minds, easy to capture and write down in a doc. By contrast, the fast judgment calls we make based on experience and product intuition are hard to catch in the act; we have to slow down, unpack them, and put them into words. This reminds me a lot of [*Thinking, Fast and Slow*](https://book.douban.com/subject/10785583/), which I strongly recommend.

Putting the diagnostic logic and the solutions together also gives you a more systematic grasp of the problem. So a proper solution template needs both the basic diagnostic flow and a few solutions before other people can actually understand and use it.

**So what principles should a good solution follow?**

**1. Use numbered steps**

Format instructions as "1. 2. 3." or "(1), (2), (3)," and try to keep each step to a single action.

**2. Don't give the user multiple methods at once**

Sometimes we list every workaround we know just to show off how many tricks we have up our sleeve. Users don't understand the product anywhere near as well as support does. Based on your experience and product knowledge, just give them the single best solution first. If that doesn't work, you can always offer the second one later.

**3. Never use vague or ambiguous instructions**

For example, when guiding someone on a website, giving them a direct link to the exact page beats telling them to click some button in the bottom-left or top-left corner every single time.

**4. Keep the big picture in mind and picture the full context**

In many ticketing systems, the email or reply a user receives isn't just your solution block; it also has a custom header and footer wrapped around it. Before you write a reply, know where and how it's going to show up.

## How to get users to actually accept your reply: dealing with an angry child

No matter how good a solution is, if the user refuses to accept it, none of it matters.

**Before you fix the problem, address the user's emotions. That's where the real difficulty of customer support lies.** It reminds me of a book I read, [*Don't Think You Understand a Child's Mind*](http://book.douban.com/subject/6429253/). Of course, I'm not calling users children; it's just the exact same dynamic. Picture yourself trying to lecture a crying, screaming kid with pure logic. That's obviously not a politically correct movie, because in movies, pure logic can solve anything.

**Cut the fluff, and keep your tact in check.** The more directly you face the user's issue, the more sincere you feel to them. Of course, sometimes company PR rules stop you from saying things straight, and that's the worst part: it's miserable for both support and the user.

**Tailor your reply, and don't lean too hard on canned templates.** The more polished your templates get, the more robotic support becomes, losing all flexibility. Sometimes a user replies with new details, and if support decides those details aren't useful, they just ignore them and paste the same template all over again.

## The mindset you need in customer support: take it personally and you've already lost

When users reach out with a problem, they usually bring frustration along with it. As a normal human being, it's only natural for your own temper to flare up during the exchange, yet you really can't lose your cool. You have to separate things clearly: most of the time, users are venting at the product itself, not attacking you or your competence.

"Whatever begins in anger ends in shame." (From [*Poor Charlie's Almanack*](http://book.douban.com/subject/5346110/))

I used to wonder why product managers don't just talk directly to all these users. Wouldn't that help them understand user needs and pain points better? Actually, no. When users talk to support, their limited grasp of the product makes it hard for them to articulate what they actually need, and their emotions get mixed in too. Customer support acts as a great filter, screening out the noise from user feedback and passing the genuinely useful signal along to product managers.

In the end, as a support rep, I'm still figuring out how to pass the user's voice to product managers more effectively, and how to help them see the true urgency and importance of each product issue. Maybe I'll share more on that another time.
