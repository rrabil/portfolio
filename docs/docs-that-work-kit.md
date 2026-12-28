---
sidebar_label: Docs That Work Kit
title: "Docs That Work Kit: A Blueprint for My Docs Sites"
description: "How I built one starter kit that gives every docs site the same checks, publishing pipeline, and AI-ready features, so one fix reaches every site."
---

import WorkTags from '@site/src/components/WorkTags';
import KitDiagram from '@site/src/components/KitDiagram';

# Docs That Work Kit: A Blueprint for My Docs Sites

<WorkTags skills="Content engineering, Docs-as-code, Agent-ready docs, AI workflow design" tools="Docusaurus, MkDocs, Quarto, GitHub Actions, Vale, Lychee, Copier, Claude Code" />

## Problem

One of the most mind-blowing things about AI is how quickly someone with little to zero coding experience can build something that looks *really* cool. I’ve [written before](https://richardrabil.com/2026/11/07/a-fun-use-of-ai-transform-old-documents/) about how a fun way for writers to learn about AI is to transform old documents into attractive websites.

But this also presents a problem. In your creative fervor, you may end up building siloed websites that have certain features in common, but that aren’t sharing components that would make them more consistent and easier to maintain.

In my case, I had three docs sites running copies of the same pipeline: Vale to check style, Lychee to check links, a Markdown twin of every page, an `llms.txt` file for AI agents, and a “Use with AI” menu. Every time I fixed something on one site, I had to remember to fix it on the other sites.

And I was only just starting. What would happen when I built a sample in Mintlify, which has its own checks, but which would nonetheless need some other reusable components of mine? And what about the docs sites for any of my future projects? Copying the same setup by hand into every new project was not going to scale.

## Solution

I realized I needed a blueprint design that every new site could start from.

That blueprint is my Docs That Work kit. It's a starter template for any docs site or writing sample I create. It uses a tool called [Copier](https://copier.readthedocs.io/), which asks a few questions and then builds a new site with the checks, the publishing pipeline, and the AI-ready features already in place.

The key decision was that sites don't keep their own copy of the content publishing pipeline. They call the kit's version of the pipeline instead. That way, when I fix something once, every “child” or “connected” site gets the fix.

<KitDiagram />

Additionally, I made sure that every site built from the kit follows the same “ground rules”:

1. Every check has an ID and a tier. A hard failure stops the site from going live, while a soft failure is logged but doesn’t hold up the build.
2. Every site carries a small file with standard metadata: title, type, and tags. That way, if necessary, my portfolio can read the metadata to build its [Work](/work/) cards.

Once the pipeline was shared, I kept adding other features to it:

1. Every week, a job gathers each site’s changes and adds them to its changelog. For sites that have a release notes page, AI then turns them into release notes in plain language. The job also opens one pull request a week and sends me content for review before publishing.
2. Another weekly job checks every link on each live site that uses it to ensure they don’t return any errors.
3. Because the checks can only review what *agents* read, I added another checklist for what *people* see. For example, I added items for how the browser tab icon and headings look in dark mode. Every item on that list came from a problem I found while working on the sites.

I considered adding reusable skills to the kit, but after some research decided to keep the skills in a [separate library](/work/shared-skills-library/). Instead, the kit serves as a template that enables the shared skills library, so every new site starts with the same tools on hand.

## Outcome

Here’s where the kit is in use as of December 2026:

- My game design site was the first to run the kit’s full pipeline. This portfolio was the second.
- My portfolio and my interactive storytelling report use its “Use with AI” menu.
- Four repos (the kit itself, the portfolio, the storytelling report, and the game design site) get their changelog from its weekly job. All but the portfolio get release notes too.

But the coolest thing is how the kit runs a standard pipeline of checks that catch issues I would have missed. The checks that make sure AI agents can read each site started as fixes I made on this portfolio. Those fixes raised its score on [AFDocs](https://afdocs.dev), a tool that rates how well AI agents can use a docs site, from 87 to 97 out of 100. And when I first tested the kit on a throwaway site, it failed three times and helped me learn from the mistakes before rolling it out across my real sites.

## See the Work

- [Docs That Work Kit on GitHub](https://github.com/rrabil/docs-that-work-kit)
- [Game Design Document](https://gamedesigndoc.richardrabil.com), a site built on the kit
- [Shared AI Skills Library and Plugin](/work/shared-skills-library/), the library that the kit turns on in every new site
- [How I Built This Site](/how-i-built-this)
