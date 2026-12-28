---
sidebar_position: 1
hide_table_of_contents: true
title: Work
description: Published, production work in three practices—technical communication, knowledge architecture, and content engineering—plus writing on the craft.
---

import WorkFilter from '@site/src/components/WorkFilter';
import FilterSection from '@site/src/components/WorkFilter/FilterSection';
import SampleGrid from '@site/src/components/SampleGrid';
import {productDocs, developerDocs, reportsAndTraining, iaKm, aiKnowledge, careerCraft} from '@site/src/components/SampleGrid/data';

# Work

My work falls into three practices that build on each other: technical communication (the docs people read), knowledge architecture (the structure under the docs), and content engineering (the systems that run them). In some cases the original venue is paywalled, and I've linked to an archived copy on my blog instead.

<WorkFilter />

<FilterSection show="product-docs developer-docs reports">

## Technical Communication

Technical writing and documentation for SaaS and enterprise products: user, admin, configuration, implementation, and engineering docs (such as SDK and API content).

<FilterSection show="product-docs">

### Product Docs

<SampleGrid items={productDocs} headingLevel={4} />

</FilterSection>

<FilterSection show="developer-docs">

### Developer Docs

<SampleGrid items={developerDocs} headingLevel={4} />

</FilterSection>

<FilterSection show="reports">

### Reports, Design, and Training

<SampleGrid items={reportsAndTraining} headingLevel={4} />

</FilterSection>

</FilterSection>

<FilterSection show="knowledge-architecture">

## Knowledge Architecture

Information architecture, content models, taxonomy, and knowledge management: the structure that keeps docs findable, consistent, and ready for AI.

<SampleGrid items={iaKm} />

</FilterSection>

<FilterSection show="content-engineering">

## Content Engineering

Docs-as-code, publishing pipelines, AI workflows, and agent skills.

This is where I build the systems behind the docs: the pipelines, automations, and AI workflows that cut manual effort for writers and make content usable for both people and AI agents.

Most of these projects run inside Oracle, so I can't share the source files. Instead, each story below covers the problem, what I built, and what came of it. For a pipeline you can look inside, see [How I Built This](/how-i-built-this), which covers the [content pipeline](/how-i-built-this#content-pipeline), [Doc Detective checks](/how-i-built-this#doc-detective-checks), [agent skills](/how-i-built-this#skills), and [AGENTS.md](/how-i-built-this#agentsmd) file behind this site.

<SampleGrid items={aiKnowledge} />

</FilterSection>

<FilterSection show="career-craft">

## Career & Craft

Writing on the craft of technical communication.

<SampleGrid items={careerCraft} />

</FilterSection>
