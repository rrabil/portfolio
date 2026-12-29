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

Technical writers now have a new audience: AI agents. And while agents benefit from many of the same quality markers that humans do, such as a logical structure and clear sentences, they have unique needs as well. A person can glance past menus and visual cues to find the paragraph they came for. But an AI agent that answers a question about a product doesn't need any formatting. It needs a clean copy of the page. It also needs a way to find the right page in the first place.

I wanted our docs at Oracle Utilities to serve humans as well as agents. One common strategy is to generate readable HTML content for humans, as well as Markdown copies for agents. The question was: How do we do that without asking writers to maintain a second version of every HTML file?

## Solution

I used AI to build and test a framework for my team that makes docs more agent-friendly. Writers create and maintain one source in Markdown, including dynamic content such as variables, snippets, and conditions. This content is resolved and rendered as HTML for human consumption. The agent-friendly framework then picks up the HTML and takes care of the rest:

- **A Markdown twin of each topic:** The framework creates a copy of the rendered web page in a clean Markdown file, which AI agents read most easily.
- **An `llms.txt` file for each guide:** An index that tells agents where each clean copy can be found. Each guide home page also includes a short line for AI agents that points them to the `llms.txt`.
- **No second version to maintain:** The framework derives the Markdown twins and llms.txt automatically from the rendered HTML, so writers don't have to manually maintain two sources.

<AgentReadyDiagram />

I also added a menu that regular readers see: a **Use with AI** button beside every page title. I designed the menu iteratively with my AI toolset after benchmarking three agent-friendly documentation websites and evaluating different ways of presenting the information. The menu has three options:

- Copy the page as Markdown, ready to paste into an AI tool.
- View the page as Markdown.
- View the guide's `llms.txt` index.

I piloted the framework on the docs for [Oracle Utilities Intelligent Customer Assistant](/work/ai-bill-assistant), an AI chat assistant that explains your utility bill in plain language. Additionally, I incorporated a method to test the content with [AFDocs](https://afdocs.dev), a tool created by Dachary Carey of NVIDIA, which scores how well AI agents can find and use a set of docs. The score gave me something concrete to improve against, rather than guessing at what an agent might need. I also used subagents to run tests on the content, such as opening the menu and seeing what they could discover from there.

## Outcome

- The agent-friendly score went from 49 to 91 out of 100 for both guides. The biggest difference came from making the Markdown and `llms.txt` files discoverable, so that agents could actually get to them.
- Both guides are live on Oracle's docs site, with the button, the Markdown twins, and an `llms.txt` index for each guide.

## See the Work

- [Intelligent Customer Assistant Overview Guide](https://docs.oracle.com/en/industries/utilities/intelligent-customer-assistant/intelligent-customer-assistant-overview/index.html) on Oracle Help Center
- [Intelligent Customer Assistant Admin Portal Guide](https://docs.oracle.com/en/industries/utilities/intelligent-customer-assistant/intelligent-customer-assistant-admin-portal/index.html) on Oracle Help Center
