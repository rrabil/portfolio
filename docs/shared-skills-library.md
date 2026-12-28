---
sidebar_label: Shared AI Skills Library and Plugin
title: "Shared AI Skills Library and Plugin (Personal Use)"
description: "How I built one shared, versioned library of AI skills that every one of my projects installs, instead of copying skills between projects."
---

import WorkTags from '@site/src/components/WorkTags';
import SkillsLibraryDiagram from '@site/src/components/SkillsLibraryDiagram';

# Shared AI Skills Library and Plugin (Personal Use)

<WorkTags skills="Content engineering, AI enablement, AI workflow design, Docs-as-code" tools="Claude Code, GitHub, Agent Skills format" />

## Problem

As I created and developed more websites for my writing and development projects, I realized I was running into the same issue repeatedly: I was creating skills for one project that were reusable in nature and needed to be shared across projects rather than copied. And since I incorporate learning loops in my skills, I needed the skills to be version controlled, distributed, and updated from a central location.

## Solution

Taking a cue from the docs team at [Elastic](https://github.com/elastic/elastic-docs-skills), I created a shared skills repository with a marketplace framework. A marketplace contains one or more plugins, which in turn can contain a list of skills. I could then install the marketplace in Claude or another AI tool, so that the skills would be available to any of my chat sessions and any connected repositories. The key parts of the solution are:

- I put each skill in one location. A skill that applies to two or more projects goes into the marketplace, whereas a skill only used in one project stays in that project.
- I worked with Claude to come up with two plugins, each of which has its own version number based on the [semver](https://semver.org/) scheme.
  - A `docs` plugin for writing, editing, and reviewing
  - A `dev` plugin for building and checking code
- I designed the skills to use the open [Agent Skills format](https://agentskills.io/), so they work in Claude, Codex, and any other agents that read that format.
- I adapted a few skills from [GitBook](https://github.com/GitbookIO/docs-skills) (MIT) and [Elastic](https://github.com/elastic/elastic-docs-skills) (Apache 2.0). In most cases, I kept their wording, license notice, and a link to the version.
  - [prerequisite-gap-checker](https://github.com/GitbookIO/docs-skills/blob/23a86ec1fbd6a2b5e0ed6fcc66c362a0f0e63465/skills/prerequisite-gap-checker/SKILL.md), from GitBook
  - [ai-readiness](https://github.com/GitbookIO/docs-skills/blob/23a86ec1fbd6a2b5e0ed6fcc66c362a0f0e63465/skills/ai-readiness/SKILL.md), from GitBook, with rules from two Elastic skills
  - [release-notes-writer](https://github.com/GitbookIO/docs-skills/blob/23a86ec1fbd6a2b5e0ed6fcc66c362a0f0e63465/skills/release-notes-writer/SKILL.md), from GitBook
  - [docs-review](https://github.com/elastic/elastic-docs-skills/blob/5c7d67839a05d372525db6a282e4b9ef27c38383/skills/review/docs-review-pr/SKILL.md), from ideas in four Elastic skills
  - [docs-validate-code-samples](https://github.com/elastic/elastic-docs-skills/blob/5c7d67839a05d372525db6a282e4b9ef27c38383/skills/review/docs-validate-code-samples/SKILL.md), from Elastic
  - [docs-redirects](https://github.com/elastic/elastic-docs-skills/blob/5c7d67839a05d372525db6a282e4b9ef27c38383/skills/authoring/docs-redirects/SKILL.md), from Elastic
- I worked with Claude to set up a process in which each change to a skill goes through a pull request with automated checks, such as making sure that required fields are filled in, that no step names any AI tool-specific commands (this needs to be tool-agnostic, after all!), and that each change increments the version number and adds a changelog entry.
- I also worked with Claude to ensure that my [documentation kit](/work/docs-that-work-kit/) enables the skills library, so that every new site built from the kit gets the skills on day one.

<SkillsLibraryDiagram />

## Outcome

For the initial version of the library, I added 8 reusable skills that serve 4 repos:

1. **de-slop:** edits drafts so they sound human, with a Simplified Technical English mode for technical docs.
2. **docs-review:** reviews docs before they ship and gives one report with a pass, comment, or fix verdict.
3. **prerequisite-gap-checker:** finds the accounts, tools, and earlier steps that a task page assumes but never tells the reader to set up.
4. **ai-readiness:** checks that AI assistants can find, split, and quote each page correctly.
5. **release-notes-writer:** writes release notes and changelog entries from pull requests, commits, or tickets.
6. **docs-validate-code-samples:** checks the code samples in docs pages.
7. **docs-redirects:** adds redirects when pages move, change names, or are deleted.
8. **precheck:** runs a repo’s automated checks on my computer before I push.

## See the Work

- [Shared Skills Library on GitHub](https://github.com/rrabil/skills)
- [Docs That Work Kit](/work/docs-that-work-kit/) (my docs built repo)
