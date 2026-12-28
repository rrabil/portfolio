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

#### Docs-as-Code Transformation (September 2026–Present)

- Lead my team's migration from DITA/XML to Markdown in Git. Design the migration spec and pattern for Oracle Industries docs teams, run end-to-end test migrations, and create Codex agent skills to automate key steps of the process.
- Collaborated with a developer on a migration tool that converts published HTML to Markdown, creates repositories where needed, and places each publication in the right location. The tool has converted and placed 1,000+ publications in under 30 hours of automated run time, and I contribute pull requests as the migration surfaces new cases.
- Built a test harness and AI agent workflows that validate, repair, and log every fix as a rule, first proven on 33 pilot publications converted in under 12 hours.
- Designed the Git repository architecture for Oracle Industries docs teams, now standardized across 115 repositories, with a branching policy and automated link and style checks now built into our authoring plugins.

#### AI Authoring Workflows (March 2026–Present)

- Write specs and product requirements (PRDs) for the Oracle Industries AI authoring tool, now rolled out to 60+ writers, and ran MVP and UAT testing through GA rollout.
- Architected and administer a shared AI knowledge workspace (approved prompts, a cross-team prompt library, and team context files) and converted it into an installable AI plugin for ChatGPT and Codex.

#### Product and Engineering Docs (2016–Present)

- Have owned the docs for 20+ products and 40+ guides since 2016. Currently own and maintain a variety of user, admin, configuration, and implementation guides for customer-facing SaaS products in affordability, customer engagement, energy efficiency, rates, and analytics, and for on-premises analytics, totaling 1,000+ pages of content.
- Lead writer for Intelligent Customer Assistant, a new AI chat that explains utility customers' bills from their own cost and usage data. Wrote and published its docs from Git, ran AI agents to test them against the live product (saving about 10 hours of PM and engineering review), and piloted llms.txt and Markdown twins that raised the docs' AFDocs agent-readiness score from 49 to 91.
- Lead the modernization of the Opower Data Transfer Standards, the interface specifications utilities use to launch and run Opower products, with a new information architecture and a structured data model.
- Restructured SDK, embedded widget, JavaScript integration, and SSO configuration content around developer tasks, and close gaps between documented and actual behavior that surface in engineering and customer troubleshooting.
- Maintain the team's documentation standards, including WCAG accessibility rules, and lead iteration planning and intake in Jira, with AI automations that draft documentation tickets and release-notes placeholders.

#### Structured Content Migrations (2017–2025)

- Led the migration of 40+ guides from MadCap Flare to enterprise DITA/XML in Oxygen, with standards for reusable components, metadata, and images.
- Led the team-wide move of the remaining print documentation to the web: wrote the migration plan, designed the navigation and cross-linking rules, and built a CSS stylesheet to match Oracle branding.

### Opower—Senior Technical Writer

*Arlington, VA · April 2012–July 2016 · Energy-efficiency SaaS for utilities; acquired by Oracle in 2016*

- First technical writer hired by the company's first documentation manager: created product and engineering docs and release notes, built single-source publishing for print and web, and later hired and onboarded three writers.
- Led a cross-org initiative to design a full-lifecycle SOP knowledge system for delivery teams, from SME focus groups to the content model, taxonomy, governance, and adoption training. It is still in active use at Oracle a decade later.
- Co-led the design of the company's central product knowledge base, which sales and implementation teams relied on for accurate product claims. It is still in use at Oracle.
- Managed localization of technical briefs into six locales, working directly with the translation vendor, setting its review guidance, and managing translation memory. Used condition tags to adapt data specifications for four English-speaking markets.

### SAIC—Technical Writer/Editor

*Rockville, MD · October 2011–April 2012*

- Collaborated with software engineers, systems analysts, and other technical staff in an Agile environment to document grants management applications and public health data repositories for the Department of Health and Human Services (HHS) Health Resources and Services Administration (HRSA).
- Developed system and software documentation (business requirements, XML data dictionaries, design documents, technical specifications, release notes, online help, training presentations) to help users learn and understand the products. Ran usability testing for a large-scale web redesign.

### Digital Infuzion—Technical Writer/Editor

*Rockville, MD · June 2006–October 2011*

- Created and maintained system and software documentation in support of large-scale federal healthcare IT contracts, working closely with development teams. Ran usability tests to improve the corporate website and the efficacy of user guides.
- Wrote the technical sections of 100+ page federal proposals that won new contract awards (technical solution, system architecture, software development and testing approach, implementation work plan, and information security), and wrote and shaped the executive summaries.
- Researched and wrote technical marketing materials, including service descriptions, web copy, success stories, and product profiles. Developed a detailed content model of the marketing material (metadata dimensions, information types, and content units) to support planning, structure, and consistency.
- Wrote and edited the system architecture description for the NIH/NIAID Division of AIDS Enterprise System, a clinical research platform, published in the online appendix to a [2011 JAMIA article](https://pmc.ncbi.nlm.nih.gov/articles/PMC3241160/).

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
