---
title: Work
description: Published, production work in three practices—technical communication, knowledge architecture, and content engineering—plus writing on the craft.
---

import {PageIntro} from '@site/src/components/PageLayout';
import WorkSections from '@site/src/components/WorkSections';
import SectionCards from '@site/src/components/WorkSections/SectionCards';
import FilterSection from '@site/src/components/WorkSections/FilterSection';
import SampleGrid from '@site/src/components/SampleGrid';
import {productDocs, developerDocs, reportsAndTraining, iaKm, aiKnowledge, careerCraft} from '@site/src/components/SampleGrid/data';

<PageIntro>

# Work

My work falls into three practices that build on each other: **technical communication** (the docs people read), **knowledge architecture** (the structure under the docs), and **content engineering** (the systems that run them). In some cases the original venue is paywalled, and I've linked to an archived copy on my blog instead.

</PageIntro>

<SectionCards />

<WorkSections>

<FilterSection practice="tc" show="product-docs developer-docs reports">

## Technical Communication

Technical writing and documentation for SaaS and enterprise products: user, admin, configuration, implementation, and engineering docs (such as SDK and API content).

<FilterSection show="product-docs">

### Product Docs

<SampleGrid items={productDocs} headingLevel={4} />

</FilterSection>

<FilterSection show="developer-docs">

### Developer Docs

<SampleGrid items={developerDocs} layout="wide" headingLevel={4} />

</FilterSection>

<FilterSection show="reports">

### Reports, Design, and Training

<SampleGrid items={reportsAndTraining} layout="thirds" headingLevel={4} />

</FilterSection>

</FilterSection>

<FilterSection practice="ka" show="knowledge-architecture">

## Knowledge Architecture

Information architecture, content models, taxonomy, and knowledge management: the structure that keeps docs findable, consistent, and ready for AI.

<SampleGrid items={iaKm} />

</FilterSection>

<FilterSection practice="ce" show="content-engineering">

## Content Engineering

The systems behind the docs: pipelines, automations, and AI workflows that make content usable for people and AI agents.

<SampleGrid items={aiKnowledge} layout="pair" />

[For a pipeline you can look inside, see How I Built This](/how-i-built-this)

</FilterSection>

<FilterSection practice="cc" show="career-craft">

## Career & Craft

Writing on the craft of technical communication.

<SampleGrid items={careerCraft} layout="list" />

</FilterSection>

</WorkSections>
