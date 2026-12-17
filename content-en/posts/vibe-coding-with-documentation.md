---
author: "Joe"
date: 2025-09-12T12:42:14+08:00
description: "Practical lessons from coding with AI: splitting README and docs clearly to cut down noise and work more smoothly."
draft: false
tags: ["Vibe Coding", "Work Reflections"]
title: "Documentation-Driven Vibe Coding: Splitting Roles Between README and docs"
---


After six months of coding alongside AI, I've boiled Vibe Coding down to something pretty simple: collaborating with AI through documentation.

After all, chat threads are full of noise. As long as AI is still bound by context limits, fixing one thing while breaking another is just part of the deal. Documentation, on the other hand, gives you and the AI a relatively stable shared context, from a rough idea to a clearer plan, and from shipping small standalone tasks to reviewing code against the docs.

That said, documentation isn't just memory; it's also order. You have to separate settled reference docs from work-in-progress docs. As the saying goes, when everything is a priority, nothing is. The goal is to cut down noise, lock in settled logic, and still keep it easy to update whenever things change.

These days, keeping docs right inside the repo is a no-brainer. Even for private repos, I still take the time to write a proper README, both for my future self and for the AI.

Based on what I've learned recently, I redesigned how README and docs split the work. It's just my own experiment and probably won't fit everyone, though it might give you a few ideas.

## Splitting the work: README vs. docs

- **README.md**: The repo's front door, covering the overview, environment setup, directory map, and doc rules. It's the public face of the project and a quick-start guide for your future self.
- **docs/**: The repo's knowledge base, holding product vision, settled requirements, work-in-progress plans, and bug logs. It's the internal archive for every decision and lesson tied to the product and its implementation.

How they relate:

- README is the **index and rulebook**, telling you what's in the project and how to use it.
- docs is the **content and knowledge**, storing requirements, plans, bugs, and settled decisions.

## Designing the README

1. **Overview**
- One-sentence summary of what the project does
- Brief note that the repo contains both code and docs (scope/specs/staging/bugs)
2. **Getting Started**
- Environment dependencies
- Installation steps
- How to run it
3. **Project Structure**
- Tree diagram showing the repo directories (src, tests, scripts, docs, etc.)
4. **Docs Structure**
- Overview of the `docs/` subdirectories and what each does:
- `scope/` → Vision and principles
- `specs/` → Settled decisions
- `staging/` → Active execution docs (with status tags)
- `bugs/` → Bug logs (with status tags)
- Clear naming convention: `[status] short-description.md`

## Designing the docs knowledge base

### 📂 Directory layout

```
docs/
├── scope/       # Product vision, scope, principles, and other long-term decisions
├── specs/       # Settled requirements and technical implementation logic
├── staging/     # Staging area: plans moving from idea to execution, eventually merged into specs or dropped
├── bugs/        # Tricky bug logs and their solutions
```

### 📝 Naming convention

```
[status] short-description.md
```

**Status Definitions**

- `[open]`: In progress, plan is moving forward or issue is still under investigation
- `[solved]`: Resolved, plan has shipped and been locked into specs, or bug has a conclusion
- `[abandoned]`: Dropped, no longer moving forward or confirmed non-reproducible

**Examples**

- staging/[open]new-import-flow.md
- staging/[solved]data-cleaning-logic.md
- bugs/[abandoned]proxy-auth-bug.md

### 🔄 Document lifecycle

1. New requirement → Write to `staging/[open] xxx.md`
2. Plan finished and settled → Move / merge into `specs/`, mark original file `[solved]` or delete it
3. Plan confirmed not happening → Mark as `[abandoned]`
4. Same for bugs, whose final status can only be `[solved]` or `[abandoned]`

With this setup:

- **README** serves as the front door, helping AI or your future self get up to speed quickly.
- **docs** serves as the knowledge base, keeping product and implementation knowledge neatly archived.
- **Best practice** is using the README → docs split so code and documentation live in the same place and evolve together.
