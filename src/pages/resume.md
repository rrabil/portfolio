---
title: Resume
description: Principal Technical Writer specializing in product and engineering docs, docs-as-code, and AI content engineering—work experience, tools, and publications.
wrapperClassName: page-resume
---

import {PageIntro, PageBody} from '@site/src/components/PageLayout';

<PageIntro>

# Richard Rabil, Jr.

**Principal Technical Writer | Knowledge Architecture | Content Engineering | Docs-as-Code**

I create documentation and knowledge systems that people and AI agents can trust. For 20+ years, I've documented SaaS and enterprise products in corporate, startup, and regulated environments, from user and developer guides to data specifications and the knowledge bases teams rely on. Today, in addition to my docs and knowledge management work, I lead my team's transformation to docs-as-code: moving content into Git and building the AI workflows, standards, and governance writers need to work there.

[Samples](/work) · [Blog](https://richardrabil.com/) · [LinkedIn](https://www.linkedin.com/in/rrabil)

</PageIntro>

<PageBody>

## Work Experience

### Oracle—Principal Technical Writer

*Arlington, VA · August 2016–Present*

Create and maintain technical product documentation for large-scale SaaS and on-premises products, totaling more than 1,000 pages of user, admin, configuration, and implementation guides. Own documentation systems end to end: knowledge bases, templates, content models, governance rules, style guidelines, and editorial standards. Develop specs, requirements, and content engineering solutions for a documentation authoring tool rolled out to 60+ writers, designing cross-team content libraries and context files that keep deliverables consistent with enterprise standards. Lead large-scale migration of 1,000+ publications from legacy formats to modern repositories, designing the architecture, templates, and contribution policies across teams spanning five industries. Drive adoption of AI-assisted authoring and review workflows to improve documentation quality and efficiency at scale.

**See the work:** [Migration from DITA to Markdown](/work/dita-to-markdown/) · [Agent-ready docs framework](/work/agent-ready-docs/) · [Documenting an AI bill assistant](/work/ai-bill-assistant/)

#### Docs-as-Code Transformation

- Lead large-scale migration effort from DITA/XML to Markdown in Git repositories across documentation teams spanning five industries. Design the repository architecture, templates, editorial and contribution policies, and supporting AI skills. Converted and placed 1,000+ publications to date, in under 30 hours of automated run time, before human review and repair.
- Create workflow diagrams for documentation modernization initiatives, mapping automated content migration, team review and validation, and reconciliation of ongoing updates, and document responsibilities, handoffs, and review cycles to support rollout planning.
- Designed the migration workflow teams follow: confirm the mappings with each team, run the migration to fit their design, then review, repair, update status pages, and republish. Documented each step in enablement guides for writers.
- Build a test harness that uses scripts and AI agents to review and repair publications as part of the migration. Defined 50+ quality checks for editorial categories such as navigation, structure, accuracy, and accessibility.
- Collaborated with a developer on a migration tool that converts published HTML to Markdown, creates repositories where needed, and places each publication in the right location. Contribute pull requests to the tool as the migration surfaces new cases. The tool has converted and placed 1,000+ publications so far, in under 30 hours of automated run time.
- Designed the Git repository architecture for Oracle Industries docs teams: a group and subgroup hierarchy across five industries, now standardized across 115 repositories. Defined the branching policy and automated link and style checks (now built into our authoring plugins), and researched practices from other teams and the industry to set the approach. Created ownership pages that name who is responsible for each team's repositories.

#### AI Authoring Workflows

- As workflow developer for the Oracle Industries AI authoring tool, now rolled out to 60+ writers, write specs and product requirements (PRDs) and help engineers design the solutions, covering features such as content reuse, condition tags, variables, accessibility content, and the authoritative context, provenance, and source evidence behind each draft.
- Helped design the workflow for reusing content, including whole topics, across repositories: where shared content is stored, how publications pull it in, and which files and steps are needed. Wrote the team's guide, with a workflow diagram.
- Designed a topic metadata model that classifies each topic as a concept, task, or reference, with reader-facing labels and a way to fill in the metadata automatically from existing files. Engineers accepted the design for development.
- Turned the agent-ready framework I built for the Intelligent Customer Assistant docs into requirements for wider use across our documentation, backed by my test results and live builds. Engineers accepted it as the framework to build from.
- Created test cases and ran MVP and UAT testing through GA rollout, working across teams to find problem areas and drive adoption.
- Architected a shared AI knowledge workspace for technical writers across Oracle Industries teams, with approved prompts, a cross-team prompt library, and team context files (audiences, document types, metadata) that keep AI-assisted drafts consistent with Oracle style. Converted it into an installable user assistance AI plugin for ChatGPT and Codex, and set lifecycle and governance rules for its assets. The context files and prompts, with the categories, metadata, and structure I designed, now support the AI authoring tool from a shared repository.
- Define the rules for new AI workflows: what AI can safely consume, what to include or exclude, and the test criteria each run is evaluated against.

#### Product and Engineering Docs

- Write and maintain user, admin, configuration, and implementation guides for customer-facing SaaS products (affordability, customer engagement, energy efficiency, rates, and analytics), and maintain the 700+ page documentation set, including the installation guide, for the on-premises Oracle Utilities Analytics Warehouse, for 1,000+ pages of content in all.
- Led the docs for a major Data Intelligence release: implementation, administration, source application setup, user, and reference guides.
- Lead writer for Intelligent Customer Assistant, a new AI chat that explains utility customers' bills from their own cost and usage data. Wrote and published its docs from Git, ran AI agents to test them against the live product (saving about 10 hours of PM and engineering review), and piloted llms.txt and Markdown twins that raised the docs' AFDocs agent-readiness score from 49 to 91.
- Write the Opower release notes and own their publishing schedule, aligned to the Opower release schedule, working with product managers in Agile sprints so every new product and update is covered completely and accurately.
- Lead the long-term modernization of the Opower Data Transfer Standards, the interface specifications utility integration teams use to launch and run Opower products. Designed a new information architecture, a structured model for core data (data types, allowed values, nullability), and scenario-based guidance that helps integrators choose the approach that fits their business.
- Restructured SDK, embedded widget, JavaScript integration, and SSO configuration content around developer tasks, and close gaps between documented and actual behavior that surface in engineering and customer troubleshooting.
- Create and own documentation systems end to end, including knowledge bases, source repositories, publishing workflows, and the content models used to build guides for Oracle Help Center. Set the rules for what stays internal, what goes external, and what is reused across both.

#### Standards and Planning

- Maintain the team's documentation standards (content rules, structural templates, SOPs, and peer-review standards) and audit deliverables for completeness, accuracy, and consistency.
- Lead the team's iteration planning and triage cross-functional documentation requests in Jira, from product, support, delivery, and Help Center feedback. Built intake workflows, including an AI agent workflow that drafts Jira documentation tickets and a Slack form that captures release-notes inputs. Redesigned the release-notes intake workflow and built AI automations that create draft placeholders and prepare content from a predefined style and template.
- Track deliverables on the team's status pages in a RACI-style view that shows where leadership decides and where it only needs to stay informed.
- Onboard new writers and product managers to the documentation process and release notes, and coach writers on products, documentation plans, and efficient tool use.
- Wrote WCAG accessibility rules into the team style guide and AI prompts, and apply them to published content (image and table descriptions, image dimensions, table header rows, fixes from accessibility testing).

#### Structured Content Migrations

- Led the migration of 40+ guides from MadCap Flare to enterprise DITA/XML in Oxygen. Designed the standards and strategies for content directories, reusable components, metadata (variables and condition tags), and images.
- Led the team-wide move of the remaining print documentation to the web: wrote the migration plan, designed the navigation and cross-linking rules, built a CSS stylesheet to match Oracle branding, and restructured content to be more responsive and maintainable.

### Opower—Senior Technical Writer

*Arlington, VA · April 2012–July 2016*

First technical writer hired at Opower, a venture-backed energy-efficiency SaaS company for utilities, acquired by Oracle in 2016. Created and maintained product and engineering documentation, system diagrams, release notes, and single-source publishing architectures with multichannel output. Led cross-org initiatives to build a full-lifecycle SOP knowledge system and a central product knowledge base from scratch—defining content models, taxonomies, information architectures, governance, and lifecycle rules that scaled contributions company-wide and remain in active use at Oracle a decade later. Developed documentation frameworks, style guidelines, and templates, and hired and onboarded three writers.

- As the first technical writer hired by the company's first documentation manager, created and maintained product and engineering documentation for venture-backed energy efficiency SaaS products, including diagrams and system visuals. Wrote release notes and built the project architecture for single-source publishing, with multichannel targets and conditional tagging strategies so one source fed both print and digital outputs.
- Led a cross-org initiative to design a full-lifecycle SOP knowledge system for Opower delivery teams from scratch, working from ambiguous requirements. Held multiple interviews and focus groups with SMEs; defined the content model, taxonomy, and information architecture; set up the governance that let contributors across the company write their own content faster; delivered adoption training and tracked content health with page metadata and macros. The system is still in active use at Oracle a decade later.
- On the Knowledge and Process Improvement (KPI) team, designed the swim-lane framework and standards for a high-profile, fast-paced program that mapped 36 delivery processes in 40 detailed diagrams for a utility client in Japan that required full transparency into every step, role, and how customers' personal information was handled. Replaced numbered-step procedures that couldn't scale across many contributors, built diagrams with engineers and configuration analysts, reviewed teammates' diagrams for consistency, and designed layouts for Japanese localization and reviewed the translated output.
- Co-led initiative to design and implement a central, authoritative product knowledge base from scratch for use across the company, including sales and implementation teams who needed accurate claims about what the product can do. Researched audience needs and designed the information architecture, content models, metadata, page layouts, templates, and workflows that allowed the system to scale. Defined lifecycle rules for maintaining and retiring content, using content reuse libraries and archiving procedures. It is still in use at Oracle.
- Managed localization of technical briefs into six locales (Spanish for Spain and Latin America, Japanese, Brazilian Portuguese, Swedish, and Chinese): worked directly with the translation vendor, set its review guidance, managed translation memory, and reviewed translated documents for layout. Used condition tags in the English source to adapt data specifications for US, UK, Canadian, and New Zealand English.
- Developed and implemented documentation frameworks (for example, information architectures, templates, style guidelines, and workflows) that saved time and improved quality as the team and product portfolio grew.
- Hired and onboarded three technical writers, teaching them how to work efficiently within our toolset and framework.

### SAIC—Technical Writer/Editor

*Rockville, MD · October 2011–April 2012*

Documented grants management applications and public health data repositories for HHS/HRSA in an Agile environment, collaborating with engineers and systems analysts. Developed system documentation including business requirements, data dictionaries, design documents, specifications, release notes, online help, and training presentations. Ran usability testing (focus groups, design documents, card sorting) for a web application redesign.

- Collaborated with software engineers, systems analysts, and other technical personnel in an Agile environment to document grants management applications and public health data repositories for the Department of Health and Human Services (HHS) Health Resources and Services Administration (HRSA).
- Developed system and software documentation (business requirements, XML data dictionaries, design documents, technical specifications, release notes, online help, training presentations) to help users learn and understand the products.
- Ran usability testing for a large-scale web application redesign, including focus groups and card sorting.

### Digital Infuzion—Technical Writer/Editor

*Rockville, MD · June 2006–October 2011*

Created and maintained system documentation for large-scale federal healthcare IT contracts, working with development teams on user guides, system specs, and training materials. Built RACI matrices for federal technical proposals and project plans. Wrote the technical sections of 100+ page federal proposals that won contract awards, including technical solutions, system architecture, and executive summaries. Ran usability tests for corporate website redesign.

- Created and maintained system and software documentation in support of large-scale federal healthcare IT contracts. Worked closely with development teams to deliver clear, useful knowledge. Ran usability tests to improve the corporate website and the efficacy of user guides.
- Built RACI matrices for federal technical proposals and project plans, showing which team owned each project or task.
- Wrote the technical sections of 100+ page federal proposals that won new contract awards (technical solution, system architecture, software development and testing approach, implementation work plan, and information security), and wrote and shaped the executive summaries. Researched and wrote technical marketing materials, including service descriptions, web copy, success stories, and product profiles for use in presentations and sales discussions. Developed a detailed content model of the marketing material (consisting of metadata dimensions, information types, and content units) to support documentation planning, structure, and consistency.
- Wrote and edited the system architecture description (logical and technical architecture, web-services data exchange, and a CDISC-based information model) for the NIH/NIAID Division of AIDS Enterprise System, a clinical research platform, published in the online appendix to a [2011 JAMIA article](https://pmc.ncbi.nlm.nih.gov/articles/PMC3241160/).

## Selected Projects

### Docs-as-code portfolio site

*This site—see [How I Built This](/how-i-built-this)*

- Build and maintain a Docusaurus site published on GitHub Pages through a gated CI/CD workflow in GitHub Actions that runs Vale style checks, link checks, a build, and content checks before any update goes live.
- Publish a machine-readable content layer: every page ships a raw Markdown twin and an `llms.txt` entry, so AI agents can retrieve the source instead of scraping rendered HTML.

### Docs That Work Kit

*[GitHub](https://github.com/rrabil/docs-that-work-kit)*

- Build and maintain a shared kit and harness of quality checks (prose style, links, build, and machine-readable content) that all my web-based documentation sites run. It raised the portfolio's AFDocs agent-readiness score from 87 to 97.

### Docs skills library

*[GitHub](https://github.com/rrabil/skills)*

- Maintain a library of AI agent skills that write, review, and check documentation, packaged as plugins that work in Claude Code, Codex, and other AI agents.

## Education

- **Texas Tech University**, Lubbock, TX—MA in Technical Communication (2007–2012)
- **York College of Pennsylvania**, York, PA—BA in Professional Writing (2003–2007)
- **Mastering API Documentation**, Docs Geek—7-part live virtual course, certificate of completion (2026)

## Tools

| Category | Tools |
| --- | --- |
| Methods | content engineering, information architecture, content modeling, metadata and taxonomy, structured authoring standards, content governance, AI knowledge workflows |
| Docs-as-code | Git/GitHub, GitLab, GitHub Pages, Docusaurus, Markdown, Vale, Lychee, VS Code, HTML, CSS, TortoiseSVN |
| API documentation | OpenAPI, Swagger, Postman, cURL, JSON |
| Authoring and CCMS | DITA/XML, Oxygen XML Author, MadCap Flare, Adobe RoboHelp, Atlassian Confluence, SharePoint |
| AI and automation | Claude Code, OpenAI Codex, ChatGPT and custom GPTs |
| Diagramming and design | Visio, Figma, draw.io, Gliffy, Mermaid |
| Productivity | Jira, Microsoft Office (Word, PowerPoint, Excel, Project), Adobe Acrobat (PDF markup and review), Slack, Snagit, Camtasia |

## Selected Publications

- "[On Delegating Tech Writing to AI: What We Gain and What We Lose](https://richardrabil.com/2026/08/08/on-delegating-tech-writing-to-ai-what-we-gain-and-what-we-lose/)." *richardrabil.com*, August 2026. On where AI-assisted writing helps and where editorial judgment still has to lead.
- "[Content Strategy in Action: Enabling Sales with Product Documentation](https://richardrabil.com/2023/12/21/my-article-from-stc-intercom-content-strategy-in-action-how-documentation-can-enable-sales/)." *Intercom*, May 2019. How documentation structure became a sales enablement asset.
- "[Order Out of Chaos: Patterns of Organization for Writing on the Job](https://alistapart.com/article/order-out-of-chaos-patterns-of-organization-for-writing-on-the-job)." *A List Apart*, July 2018. Reusable organizational patterns for writing in the workplace.
- "[Designing Wiki Templates for Today's Web](https://richardrabil.com/2018/06/12/my-article-from-stc-intercom-designing-wiki-templates-for-todays-web/)." *Intercom*, November 2017. Practical guidance for designing wiki page templates that stand the test of time as content scales.
- "[Maintain Your Wiki Garden: A Cost-Free Method for Archiving Wiki Pages in Confluence](https://richardrabil.com/2019/01/29/my-article-from-stc-intercom-a-cost-free-method-of-archiving-wiki-pages-in-confluence/)." *Intercom*, 2017. A method for archiving outdated wiki pages with only built-in Confluence features, no paid plugins.
- "[Getting Organized: Practical Guidelines for Documentation Scalability](https://www.slideshare.net/slideshow/getting-organized-practical-guidelines-for-documentation-scalability/41119405)." November 2014. Presentation delivered at a local technical communication meetup, later published on SlideShare.

See the full list on [Work Samples](/work).

## Awards

Award of Excellence from STC Washington, DC–Baltimore Chapter's 2013–2014 Summit Technical Writing Competition.

</PageBody>
