---
sidebar_position: 1
sidebar_label: DITA to Markdown migration
title: Migration from DITA to Markdown and Docs-as-Code
description: How I designed the repository architecture and built the AI skills and test harness for migrating Oracle Industries documentation from DITA to Markdown in Git.
---

# Migration from DITA to Markdown and Docs-as-Code

## The Problem

In the summer of 2026, Oracle gave every documentation team the same mandate: move all content to Markdown, whether it was stored in structured DITA or some other format. The mandate was part of a broad initiative to bring AI into more of our content creation and knowledge management work.

Markdown was the format of choice for two main reasons. It's lightweight, so AI agents can read and generate it quickly. It also suits docs-as-code, where writers store and review their docs in Git, the way developers handle code.

For Oracle Industries, that meant moving thousands of publications, owned by 60+ writers, and moving them fast.

## The Solution

Our team came together quickly to plan and run the migration for all the Oracle Industries documentation teams. I worked on both sides of it: the structure the content would move into, and the tools that would move it.

### Designing the Structure

I designed a reusable information architecture for the GitLab repositories where the publications would live. I gathered best practices from industry peers, then worked through the big decisions: how much content each repository should hold, and how to handle content reuse, variables, and condition tags in a way that scales.

I also designed the rules that every repository follows. They cover the standard publishing directories, which files to sync and which to ignore, who owns what, and how branches work. Each repository also gets contributor guidelines, an `AGENTS.md` file, and an AI writing policy.

### Moving the Content

I worked with engineers to identify the metadata each publication needed and the repositories we had to create. Together we developed an automated sequence that downloads each publication through an API, converts it, and routes it to the right directory in the right repository.

The engineers built this into a migration tool, and I run it. I create the mappings between the legacy publications and their new homes, review and update them with each team, and then run the migrations overnight. When a migration teaches us something, or a routing rule changes, I use Codex to contribute the code update to the tool.

### Checking and Finishing the Work

Converting a guide is only part of the job. Someone still has to check it, fix it, and publish it, so I built AI agent skills for those steps:

- **Repair skill.** Renders each guide, compares it against the original, checks for errors, and fixes formatting and structure issues.
- **Publishing skill.** Takes a guide through the publishing pipeline with far less manual effort.
- **Housekeeping skill.** Removes leftover test files and folders, and brings each repository's `README`, contributor guidelines, and `AGENTS.md` file back in line with the master template.

I also created a test harness that chains the steps together, and I ran pressure tests on it to validate the whole process, repairs included.

## The Outcome

The migration is still in progress. So far:

- The migration tool has converted and placed 1,000+ publications in under 30 hours of automated run time.
- The repository architecture is now standard across 115 repositories.

## See the Work

The repositories and skills are internal to Oracle, so I can't link to them here. These pages show the same approach in public:

- [How I Built This](/how-i-built-this): the docs-as-code pipeline, agent skills, and `AGENTS.md` file behind this site
- [Resume](/resume): where this project fits in my work at Oracle
