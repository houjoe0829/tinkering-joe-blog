---
author: "Joe"
date: 2026-06-02T19:18:54+08:00
description: "Latest Roam FM update: a sharper globe, pinpoint station locations, local weather, menu bar theme switching, and some thoughts on performance tuning."
draft: false
tags: ["Vibe Coding", "Random Ideas", "Building Log"]
title: ""
---

Just pushed another update for Roam FM: <https://roamfm.app/>

It's still that 24-hour global radio player tucked away in your Mac menu bar, ready to drop you randomly into some corner of the world.

Here are a few small things I worked on this time:

- Adjusted the globe's perspective and swapped in a higher-res map, so smaller countries and regions are actually visible now.
- Stations now show more accurate locations, pinpointing a specific spot inside each country.
- Added local weather and temperature for wherever a station is broadcasting from, so while you're listening to a broadcast from somewhere unfamiliar, you also get to see what the weather's like there.
- Added quick theme switching right inside the menu bar popover, so you don't have to open Settings anymore.

On top of that, I added over 100 new stations from around the world and tried to do a big round of performance optimization.

Honestly, performance tuning turned out to be way more complicated than I expected, and it's easily the hardest part of AI coding for me. Since I can't really read the code underneath, all I could do was stare at actual RAM and CPU usage, tweak things back and forth, and slowly inch closer. I still haven't really gotten the hang of profiling tools.

Finally, a huge thank you again to everyone who bought Pro to support me. There's really no feedback more direct than people paying real money for what you made.
