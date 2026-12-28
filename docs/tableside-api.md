---
sidebar_label: Tableside API Docs
title: Documenting a Restaurant API for Developers
description: How I turned an API course project into a live developer docs site, with a full reference, a quickstart, and test requests anyone can send.
facts:
  - value: "24"
    label: "endpoints with a reference page"
  - value: "~300"
    label: "summaries and descriptions that started out blank"
  - value: "2"
    label: "workflows that follow an order through the restaurant"
---

import WorkTags from '@site/src/components/WorkTags';

# Documenting a Restaurant API for Developers

<WorkTags skills="API documentation, Docs-as-code, AI workflow design, Technical writing" tools="OpenAPI, Postman, cURL, Mintlify, Markdown, Git, Vale, Claude Code" docs="https://tableside-api.richardrabil.com/" />

## Problem

Throughout my career I've written and edited a wide range of developer documentation: system architecture descriptions, data dictionaries, data transfer and extract specifications, widget integration guidance, and SDK content. But I wanted to build my skills and experience writing API documentation, which is a unique form of technical writing. And I wanted to create a writing sample that anyone could open and try.

So in the fall of 2026 I took *Mastering API Documentation*, a seven-part live course from [Docs Geek](https://www.docsgeek.io/mastering-api-documentation-course). As part of the course, students were required to document an API for a fictional restaurant ordering application. Patrons use it to browse the menu and order food, and restaurant staff use it to receive and prepare the orders.

The class started with an OpenAPI file, which describes every endpoint in a format that people and tools can both read. The structure was all there, but the words weren't. Nearly 300 summaries and descriptions had nothing but three dots as placeholders.

My job was to understand the workflows, test the endpoints, and fill in the placeholders. But I also wanted to create a real docs site, where a developer could send a request without setting anything up.

## Solution

### Testing the API and Writing the Reference

1. I sent requests with Postman and cURL to test the API and check its responses before I tried to explain it. What comes back when you create a new ingredient? What happens when you order a dish that doesn't exist?
2. I filled in the reference over several drafts of the OpenAPI file. For each operation, I tried to answer what a developer would ask: Who uses this, and why? Is there a rule I need to know? What do I do with the response? The page for [creating an order](https://tableside-api.richardrabil.com/api-reference/orders/create-an-order), for example, tells you that you need at least one dish, and that you can use the `id` you get back to retrieve, update, or delete the order.
3. As one of the class assignments, I also developed two workflows that follow an order from end to end: one for the [patron](https://tableside-api.richardrabil.com/api-flows/patron) who places it, and one for the [staff](https://tableside-api.richardrabil.com/api-flows/staff) who prepare it.

### Using AI to Edit and Review

I wrote most of the content myself, and used AI to help with some of the drafts. The AI was especially useful as a reviewer. I had it critique my draft of the "Create an order" operation, and I checked each comment against the file and my own tests before I accepted, revised, or set it aside.

Some of the comments made the page better. For example, one suggested telling developers that a new order starts with the status `Received` and a medium priority. Another comment pointed out that I had mentioned an API key when this API doesn't use any (it uses passwords and tokens). And there was one comment I almost dismissed as a hallucination, until I found the phrase in my own file.

### Creating a Docs Site

I first started drafting the docs in [Mintlify](https://www.mintlify.com/) during the course. Afterward, I worked with Claude to turn the docs into a site you can use:

- A **Try it** button on every endpoint page sends a request to a mock server, which returns sample data. (No account necessary, and the requests don't break anything.)
- A [quickstart](https://tableside-api.richardrabil.com/quickstart) that gets you from an empty terminal to your first order in three steps.
- The docs live in Git, and Vale checks the writing style. My [Docs That Work Kit](/work/docs-that-work-kit/) supplies the weekly link check and changelog.

![The Create an order page of the Tableside API docs with the Try it window open. A test request was sent, and the mock server returned a 201 Created response with a sample order.](/img/stories/tableside-api-try-it.webp)

## Outcome

- The docs are live, with a reference page for all 24 endpoints, two API workflows, and a quickstart.
- Anyone can send a test request from any endpoint page and see the response right there.
- I completed the course, passed the final exam, and earned the certificate.

## See the Work

- [Tableside API Docs](https://tableside-api.richardrabil.com/)
- [Create an Order](https://tableside-api.richardrabil.com/api-reference/orders/create-an-order), an endpoint page where you can send a test request
- [Tableside API Docs on GitHub](https://github.com/rrabil/tableside-api), including the OpenAPI file
