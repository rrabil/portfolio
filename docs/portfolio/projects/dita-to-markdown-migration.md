---
sidebar_position: 1
sidebar_label: DITA to Markdown migration
title: Migration from DITA to Markdown and Docs-as-Code
description: How I designed the repository architecture and built the AI skills and test harness for migrating Oracle Industries documentation from DITA to Markdown in Git.
---

import MigrationDiagram from '@site/src/components/MigrationDiagram';

# Migration from DITA to Markdown and Docs-as-Code

## The Problem

In the summer of 2026, Oracle delivered a mandate to all documentation teams: migrate all content to Markdown, whether it was stored in structured DITA or otherwise. The mandate came as part of a broad digital transformation initiative to integrate AI into more of our content creation and knowledge management tasks.

Markdown was chosen for two main reasons. It's a lightweight format that AI agents can read and generate very quickly, and it's conducive to a docs-as-code approach to documentation and collaboration, where writers store and review their docs in Git repositories, similar to how developers do it.

For Oracle Industries, that meant moving thousands of publications, owned by 60+ writers—and doing it fast.

## The Solution

Our team came together quickly to develop and execute a plan for rapid migration across all the Oracle Industries documentation teams. My role in this effort ranged from designing the information architecture to running the migrations themselves.

<MigrationDiagram />

### Designing the Structure

I designed a reusable information architecture for the GitLab repos where all the publications would be routed. This entailed gathering best practices from industry peers, making decisions about repo granularity (how much content belongs in each repo), and finding scalable solutions for content reuse, variables, and condition tags.

I also designed the rules for how each repo works: the standard publishing directories, what files to ignore and what files to sync, codebase ownership, branching policies, contributor guidelines, `AGENTS.md` files, and an AI writing policy.

### Moving the Content

I worked with engineers to identify the metadata required for each publication, as well as the destination repos we needed to create. Together we developed a programmatic sequence to download the publications via an API, convert them to the proper format, and route them to the appropriate repo directory.

Using the migration tool the engineers created, I create mappings between the legacy publications and their destinations, review and update those mappings with the teams, and execute the migrations using overnight runs. I also work with Codex to contribute code updates to the tool, based on updated routing rules and the lessons learned from each migration.

### Checking and Finishing the Work

Of course, converting the content was only part of the effort. I also created a set of AI agent skills to help with the rest:

- A repair skill that renders each guide, compares it against the original, checks for errors, and resolves formatting and structure issues.
- A publishing skill that dramatically shortens the manual effort needed to publish each guide through our predefined publishing pipeline.
- A repository housekeeping skill that removes unnecessary test files and folders, and aligns each repo's `README`, contributor guidelines, and `AGENTS.md` file with the master repo template for consistency.

To tie it all together, I created a test harness that chained together the steps in the process, and I ran pressure tests to validate everything from end to end, including the repairs.

## The Outcome

The migration is still in progress, but so far:

- The migration tool has converted and placed 1,000+ publications in under 30 hours of automated run time.
- The repository architecture is now standard across 115 repositories.

## See the Work

The repositories and skills are internal to Oracle, so I can't link to them here. These pages show the same approach in public:

- [How I Built This](/how-i-built-this): the docs-as-code pipeline, agent skills, and `AGENTS.md` file behind this site
- [Resume](/resume): where this project fits in my work at Oracle
