---
sidebar_label: Agent-Ready Docs Framework
title: Building an Agent-Ready Docs Framework
description: How I built and piloted a framework that gives every page a clean copy for AI agents and a "Use with AI" button for people.
facts:
  - value: "49 to 91"
    label: "agent-friendly score, out of 100, for both guides"
  - value: "2"
    label: "guides live on Oracle's docs site"
---

import AgentReadyDiagram from '@site/src/components/AgentReadyDiagram';
import WorkTags from '@site/src/components/WorkTags';

# Building an Agent-Ready Docs Framework

<WorkTags skills="Content engineering, Agent-ready docs, AI workflow design, Design and usability" tools="Markdown, Git, VS Code, OpenAI Codex" />

## Problem

People aren't the only readers of documentation anymore. AI agents read it too, and while they benefit from the same quality markers that humans do, such as structure and clarity, they have unique needs as well. A person can glance past menus and page clutter to find the paragraph they came for. But an AI agent that answers a question about the product doesn't need the formatting; it just needs a clean copy of the page. It also needs a way to find the right page in the first place.

I wanted our docs at Oracle Utilities to serve humans as well as agents. The question was: How do we do that without asking writers to maintain a second version of everything?

## Solution

I built and piloted a framework for my team that makes docs more agent-friendly, using AI to build and test it. Writers keep one source, in Markdown, and the framework takes care of the rest:

- **A Markdown twin of each topic:** The same content as the web page but in Markdown format, which AI agents read most easily.
- **An `llms.txt` file for each guide:** An index that tells an agent where each clean copy is. Every guide home page also has a short line for AI agents that points them to the `llms.txt`.
- **No second version to maintain:** The framework derives both of these automatically from the rendered HTML, so writers don't have to manually maintain two sources.

<AgentReadyDiagram />

Then there's the part that people see: a **Use with AI** button beside the page title. It opens a small menu, which I designed iteratively with my AI toolset after benchmarking multiple agent-friendly documentation websites. The menu has three options:

- Copy the page as Markdown, ready to paste into an AI tool.
- View the page as Markdown.
- View the guide's `llms.txt` index.

I piloted all this on the docs for [Oracle Utilities Intelligent Customer Assistant](/work/ai-bill-assistant), an AI chat assistant that explains your utility bill. It was a small effort among many in-flight projects, and a good proving ground.

Along the way, I checked the content with [AFDocs](https://afdocs.dev), a tool created by Dachary Carey of NVIDIA, that scores how well AI agents can find and use a set of docs. The score gave me something concrete to improve against, rather than guessing at what an agent might need. I also had agents run tests, such as opening the menu and seeing what they could discover from there.

## Outcome

- The agent-friendly score went from 49 to 91 out of 100 for both guides. The biggest difference came from making the Markdown and `llms.txt` files discoverable, so that agents could actually get to them.
- Both guides are live on Oracle's docs site, with the button, the Markdown twins, and an `llms.txt` index for each guide.

## See the Work

- [Intelligent Customer Assistant Overview Guide](https://docs.oracle.com/en/industries/utilities/intelligent-customer-assistant/intelligent-customer-assistant-overview/index.html) on Oracle Help Center
- [Intelligent Customer Assistant Admin Portal Guide](https://docs.oracle.com/en/industries/utilities/intelligent-customer-assistant/intelligent-customer-assistant-admin-portal/index.html) on Oracle Help Center
