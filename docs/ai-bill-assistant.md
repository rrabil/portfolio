---
sidebar_label: AI Bill Assistant Docs
title: Documenting an AI Bill Assistant
description: How I wrote the docs for Oracle Utilities Intelligent Customer Assistant, an AI chat assistant that explains utility bills, with an AI-powered docs pipeline.
facts:
  - value: "2"
    label: "guides live on Oracle's docs site"
  - value: "10 hours"
    label: "of writer time saved by agent testing, estimated"
---

import WorkTags from '@site/src/components/WorkTags';

# Documenting an AI Bill Assistant

<WorkTags skills="Technical writing, Docs-as-code, AI workflow design, Agent-ready docs" tools="Markdown, Git, VS Code, Confluence" docs="https://docs.oracle.com/en/industries/utilities/intelligent-customer-assistant/intelligent-customer-assistant-overview/index.html" />

## Problem

Utility bills often confuse people. The bill goes up and the customer doesn't know why. What changed? Was it the weather, a rate increase, maybe a new appliance? Customers usually need to reference multiple sources of information to find out.

Oracle Utilities Intelligent Customer Assistant was designed to answer these questions in a single place. It's a highly accurate, intelligent chat assistant that explains your utility bill, in language you can understand, based on verified patterns in your cost and usage data. It synthesizes disparate sources of information and turns them into insights you can use to investigate your bill and save energy next time.

The product needed docs for its first release. Moreover, our docs team had been building a new AI-powered docs pipeline, and this was the first project to use it from the start. It was a small effort among many in-flight projects, about 25 to 30 topics across two guides and a short My Oracle Support article. That made it a good proving ground.

## Solution

I changed my authoring approach to deliver agent-ready documentation in a timely fashion.

- I researched and created the docs in Markdown and VS Code while using our new internal AI authoring tool. The tool draws on models, skills, and context that I set up and fine-tuned using a standardized workflow.
- I developed the content natively as Markdown in our new docs-as-code Git environment, which I've taken a lead role in architecting and socializing across teams.
- I ran agents to test the content against the product itself. The agents flagged gaps and inaccuracies, and helped me update the docs.
- I made the guides agent-ready through the use of `llms.txt` indexes, Markdown twins, and a **Use with AI** button on every page. That framework is its own story, which you can read about in [Building an Agent-Ready Docs Framework](/work/agent-ready-docs).

![The Getting Started page of the Intelligent Customer Assistant Admin User Guide on Oracle Help Center, with the Use with AI menu open and a flowchart of how a customer asks the assistant about a bill](/img/stories/ica-admin-guide-getting-started.webp)

## Outcome

- Both guides are live on Oracle's docs site.
- The agent testing saved an estimated 10 hours of writer time, as well as 5 to 10 hours of product manager and engineering review time.

## See the Work

- [Intelligent Customer Assistant Overview Guide](https://docs.oracle.com/en/industries/utilities/intelligent-customer-assistant/intelligent-customer-assistant-overview/index.html) on Oracle Help Center
- [Intelligent Customer Assistant Admin Portal Guide](https://docs.oracle.com/en/industries/utilities/intelligent-customer-assistant/intelligent-customer-assistant-admin-portal/index.html) on Oracle Help Center
