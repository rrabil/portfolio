---
sidebar_position: 1
hide_table_of_contents: false
title: Work
description: Published, production work in three practices—technical communication, knowledge architecture, and content engineering—plus writing on the craft.
---

import SampleGrid from '@site/src/components/SampleGrid';
import TopicFilter from '@site/src/components/SampleGrid/TopicFilter';
import FilterSection from '@site/src/components/SampleGrid/FilterSection';
import {technicalWriting, iaKm, aiKnowledge, careerCraft} from '@site/src/components/SampleGrid/data';

# Work

My work falls into three practices that build on each other: technical communication (the docs people read), knowledge architecture (the structure under the docs), and content engineering (the systems that run them). In some cases the original venue is paywalled, and I've linked to an archived copy on my blog instead.

<TopicFilter />

<FilterSection items={technicalWriting}>

## Technical Communication

Technical writing and documentation for SaaS and enterprise products: user, admin, configuration, implementation, and engineering docs (such as SDK and API content).

<SampleGrid items={technicalWriting} />

</FilterSection>

<FilterSection items={iaKm}>

## Knowledge Architecture

Information architecture, content models, taxonomy, and knowledge management: the structure that keeps docs findable, consistent, and ready for AI.

<SampleGrid items={iaKm} />

</FilterSection>

<FilterSection items={aiKnowledge}>

## Content Engineering

Docs-as-code, publishing pipelines, AI workflows, and agent skills.

Most of the content engineering work I do professionally is proprietary and can't be shared directly. What I can point to: this site itself, a docs-as-code pipeline documented in [How I Built This](/how-i-built-this) (see its [content pipeline](/how-i-built-this#content-pipeline), [Doc Detective checks](/how-i-built-this#doc-detective-checks), [skills](/how-i-built-this#skills), and [AGENTS.md](/how-i-built-this#agentsmd)); my writing on the practice, below; and specific project examples in my [resume](/resume).

<SampleGrid items={aiKnowledge} />

</FilterSection>

<FilterSection items={careerCraft}>

## Career & Craft

Writing on the craft of technical communication.

<SampleGrid items={careerCraft} />

</FilterSection>
