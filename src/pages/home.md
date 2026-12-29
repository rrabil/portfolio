---
title: Richard Rabil
description: Principal Technical Writer, with practices in knowledge architecture and content engineering.
---

# Richard Rabil

**Principal Technical Writer · Knowledge Architecture · Content Engineering**

Delivering useful technical knowledge at scale—for humans *and* agents.

Hi, I'm Richard. I bring 20+ years of experience creating product and engineering documentation for SaaS and enterprise software.

- [View My Work](/work)
- [View My Resume](/resume)
- [Contact Me on LinkedIn](https://www.linkedin.com/in/rrabil/)

## What I do

My work falls into three interconnected practices: technical communication, knowledge architecture, and content engineering. [More about me](/about)

- **Technical Communication**: I write docs that people read and use. I research complex products, organize what I learn, and present it so readers find the answer fast. I hold a master's degree in technical communication.
- **Knowledge Architecture**: I design the structure under the docs: information architecture, content models, taxonomy, and metadata. I also set the governance rules that keep a knowledge system healthy as it grows. Good structure helps people find answers, and it helps AI agents retrieve them.
- **Content Engineering**: I build the systems that create, check, and publish the docs. I work in docs-as-code: plain text in Git, with automated style and link checks before anything goes live. I also build AI workflows and agent skills. This site is a working example: [see how I built it](/how-i-built-this).

## A sampling of things I've shipped

- [Tableside API Docs](/work/tableside-api): API Documentation
- [Migration from DITA to Markdown and Docs-as-Code](/work/dita-to-markdown): Migration Project
- [Building an Agent-Ready Docs Framework](/work/agent-ready-docs): Agent-Ready Docs Project
- [Docs That Work Kit: A Blueprint for My Docs Sites](/work/docs-that-work-kit): Docs Template Project
- [Intelligent Customer Assistant](/work/ai-bill-assistant): Overview and Admin Guide
- [Digital Self-Service - Energy Management](https://docs.oracle.com/en/industries/utilities/digital-self-service/energy-management-overview/energy_use_view_residential.html): Overview Guide
- [Analytics Visualization](https://docs.oracle.com/en/industries/utilities/opower-analytics-visualization/opower-av-user-guide/get-started-opower-av.html#GUID-46E22F9F-E5D5-41C6-829C-06803B7B0350): User Guide
- [Embeddable Widgets Integration](https://docs.oracle.com/en/industries/utilities/digital-self-service/energy-management-widget-integration-guide/improving_user_experience_scenarios_with_custom_events.html): Integration Guide
- [Data Transfer Specifications](https://docs.oracle.com/en/industries/utilities/opower-platform/data-transfer/rates-data-file-specifications.html#GUID-0973077D-0779-414D-97AD-F687C19345DB): Technical Specification
- [Order Out of Chaos: Patterns of Organization for Writing on the Job](https://alistapart.com/article/order-out-of-chaos-patterns-of-organization-for-writing-on-the-job): Article · A List Apart
- [Content Strategy in Action: Enabling Sales with Product Documentation](https://richardrabil.com/2023/12/21/my-article-from-stc-intercom-content-strategy-in-action-how-documentation-can-enable-sales/): Article · Intercom (archived)
- [Why Aesthetics Matter in Technical Docs, with Richard Rabil (Oracle)](https://document360.com/blog/why-aesthetics-matter-in-technical-docs-with-richard-oracle/): Podcast · Document360

[View all my work](/work)

## How I built this site

I maintain source Markdown files that go through a gated pipeline. The end result is two versions of every page: one for people and one for AI agents.

[See how I built this](/how-i-built-this)

1. **Source:** Markdown in Git. Plain text. Every change is a commit.
2. **Gated pipeline:** Lint (Vale), Link Check (Lychee), Build (Docusaurus), Content Checks (custom scripts), Agent Score (AFDocs), Deploy (GitHub Pages). Lint, Build, and Content Checks must pass before the deploy. Link Check and Agent Score report problems but don't stop it.
3. **Two outputs:**
   - For people: a web page, designed for reading in a browser.
   - For agents: a Markdown twin and an `llms.txt` entry, clean source that an AI agent reads without scraping.

## Contact me on LinkedIn

Send me a message or connect with me there.

[Connect on LinkedIn](https://www.linkedin.com/in/rrabil/)

[View my resume](/resume)
