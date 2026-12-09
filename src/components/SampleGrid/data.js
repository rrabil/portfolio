// Work card data. Each card has one `tags` list: plain topic names, kept in
// the same simple form as the `tags` list in a sample.meta.yml file, so the
// tags can come from there later. The Work page builds its topic filter
// chips from these lists (see TopicFilter.js). Reuse an existing tag where
// one fits; each new tag adds a new chip to the filter row.

export const technicalWriting = [
  {
    meta: 'Overview Guide',
    title: 'Digital Self-Service - Energy Management',
    blurb: 'The complete guide to the Digital Self Service - Energy Management product experience, from bill comparisons to data trends to solar power usage.',
    href: 'https://docs.oracle.com/en/industries/utilities/digital-self-service/energy-management-overview/energy_use_view_residential.html',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/dss-solar-bidirectional.webp',
    tags: ['Product docs', 'Energy and utilities'],
  },
  {
    meta: 'User Guide',
    title: 'Analytics Visualization',
    blurb: 'How subject areas, measures, and attributes come together to build visualizations and inform business decisions.',
    href: 'https://docs.oracle.com/en/industries/utilities/opower-analytics-visualization/opower-av-user-guide/get-started-opower-av.html#GUID-46E22F9F-E5D5-41C6-829C-06803B7B0350',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/av-user-guide.webp',
    tags: ['Product docs', 'Data and analytics', 'Energy and utilities'],
  },
  {
    meta: 'Integration Guide',
    title: 'Embeddable Widgets Integration',
    blurb: 'A developer guide to embedding energy management widgets in single-page and multi-utility portals.',
    href: 'https://docs.oracle.com/en/industries/utilities/digital-self-service/energy-management-widget-integration-guide/improving_user_experience_scenarios_with_custom_events.html',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/widget-integration-guide.webp',
    tags: ['Developer docs', 'Energy and utilities'],
  },
  {
    meta: 'Admin Guide',
    title: 'Data Intelligence',
    blurb: 'The full administration guide for a suite of analytics applications, covering setup, data connectors, and the procedures that keep the data current.',
    href: 'https://docs.oracle.com/en/industries/utilities/data-intelligence/266/data-intelligence-admin-guide/about-oracle-utilities-data-intelligence.html',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/admin-guide-object-storage.webp',
    tags: ['Product docs', 'Data and analytics', 'Energy and utilities'],
  },
  {
    meta: 'Technical Specification',
    title: 'Data Transfer Specifications',
    blurb: 'Documentation on transferring energy use data securely from utilities to Oracle in the right structure and format.',
    href: 'https://docs.oracle.com/en/industries/utilities/opower-platform/data-transfer/rates-data-file-specifications.html#GUID-0973077D-0779-414D-97AD-F687C19345DB',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/data-transfer-spec.webp',
    tags: ['Developer docs', 'Data and analytics', 'Energy and utilities'],
  },
  {
    meta: 'Overview Guide',
    title: 'Business Customer Engagement Digital Self-Service',
    blurb: 'Documentation about an energy management software-as-a-service product for business owners who want to save energy.',
    href: 'https://docs.oracle.com/en/industries/utilities/business-customer-engagement/business-customer-engagement-overview/power_view.html',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/bce-power-view.webp',
    tags: ['Product docs', 'Energy and utilities'],
  },
  {
    meta: 'Interactive Technical Report',
    title: 'Evaluation of Software Tools for Interactive Storytelling',
    blurb: 'An interactive online technical report comparing four authoring tools for branching game writing, scored against a 33-person industry survey.',
    href: 'https://storytelling.richardrabil.com/',
    readLabel: 'Explore the report',
    thumb: '/img/samples/storytelling-report-site.webp',
    tags: ['Authoring tools', 'Games'],
  },
  {
    meta: 'Instructional Design',
    title: 'How to Generate Great-Looking Output Using Adobe RoboHelp',
    blurb: 'A recorded tutorial on how to format production-quality output from a RoboHelp project.',
    href: 'https://www.youtube.com/watch?v=fbQ2ypdel0I',
    readLabel: 'Watch the video',
    thumb: '/img/samples/robohelp-video.webp',
    tags: ['Authoring tools', 'Training'],
  },
  {
    meta: 'Writing Workshop',
    title: 'Best Practices for Writing Procedures',
    blurb: 'A genericized internal training deck on procedure-writing standards and structure.',
    href: '/files/Procedure-Writing-Workshop.pdf',
    readLabel: 'View deck',
    thumb: '/img/samples/procedure-writing-workshop.webp',
    tags: ['Training', 'Writing craft'],
    internal: true,
  },
  {
    meta: 'Game Design Document',
    title: 'Calydon: High-Level Game Design Document',
    blurb: 'A 2011 design document for an action-adventure RPG, rebuilt in 2026 as a docs-as-code website. It covers the world, characters, story, interface, levels, gameplay, art, and audio.',
    href: 'https://gamedesigndoc.richardrabil.com/',
    readLabel: 'Explore the design doc',
    thumb: '/img/samples/calydon-design-doc-site.webp',
    tags: ['Games', 'Docs-as-code'],
  },
];

export const iaKm = [
  {
    meta: 'Article',
    title: 'Best Practices for Content Reuse',
    blurb: 'Guidelines for reusing content safely across a documentation set without losing context.',
    href: 'https://richardrabil.com/2020/04/20/some-suggestions-for-content-reuse/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/content-reuse.webp',
    tags: ['Information architecture', 'Content strategy'],
  },
  {
    meta: 'Article · Intercom (archived)',
    title: 'Content Strategy in Action: Enabling Sales with Product Documentation',
    blurb: 'How documentation structure became a sales enablement asset.',
    href: 'https://richardrabil.com/2023/12/21/my-article-from-stc-intercom-content-strategy-in-action-how-documentation-can-enable-sales/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/stc-intercom-article.webp',
    tags: ['Content strategy'],
  },
  {
    meta: 'Article · A List Apart',
    title: 'Order Out of Chaos: Patterns of Organization for Writing on the Job',
    blurb: 'Reusable organizational patterns for technical writing under real deadline pressure.',
    href: 'https://alistapart.com/article/order-out-of-chaos-patterns-of-organization-for-writing-on-the-job',
    readLabel: 'Read the piece',
    thumb: '/img/samples/alistapart-article.webp',
    tags: ['Information architecture', 'Writing craft'],
  },
  {
    meta: 'Article · Intercom (archived)',
    title: "Designing Wiki Templates for Today's Web",
    blurb: 'Practical guidance for designing wiki page templates that hold up as content scales.',
    href: 'https://richardrabil.com/2018/06/12/my-article-from-stc-intercom-designing-wiki-templates-for-todays-web/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/wiki-template.webp',
    tags: ['Knowledge management', 'Information architecture'],
  },
  {
    meta: 'Presentation · SlideShare',
    title: 'Getting Organized: Practical Guidelines for Documentation Scalability',
    blurb: 'An InfoDevDC meetup presentation on organizing documentation to scale with a growing team.',
    href: 'https://www.slideshare.net/slideshow/getting-organized-practical-guidelines-for-documentation-scalability/41119405',
    readLabel: 'View slides',
    thumb: '/img/samples/getting-organized-slide2.webp',
    tags: ['Information architecture', 'Knowledge management'],
  },
];

export const aiKnowledge = [
  {
    meta: 'Article',
    title: 'On Delegating Tech Writing to AI: What We Gain and What We Lose',
    blurb: 'What actually transfers well to AI-delegated technical writing, and where there are risks to address.',
    href: 'https://richardrabil.com/2026/08/08/on-delegating-tech-writing-to-ai-what-we-gain-and-what-we-lose/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/ai-delegating.webp',
    tags: ['AI'],
  },
  {
    meta: 'Article',
    title: 'Technical Writing Is Dead. Long Live Technical Writing!',
    blurb: 'Why the role is changing rather than disappearing as AI reshapes documentation work.',
    href: 'https://richardrabil.com/2026/02/28/technical-writing-is-dead-long-live-technical-writing/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/tw-is-dead.webp',
    tags: ['AI'],
  },
  {
    meta: 'Article',
    title: 'Experiments with Generative AI: Simple Use Cases for Technical Writing',
    blurb: 'Early hands-on experiments applying generative AI to real technical writing tasks.',
    href: 'https://richardrabil.com/2025/09/04/experiments-with-generative-ai-simple-use-cases-for-technical-writing-and-reflections-on-writer-responsibility/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/genai-experiments.webp',
    tags: ['AI'],
  },
];

export const careerCraft = [
  {
    meta: 'Podcast · Document360',
    title: 'Why Aesthetics Matter in Technical Docs, with Richard Rabil (Oracle)',
    blurb: 'A conversation on how visual design and usability shape whether documentation actually gets read.',
    href: 'https://document360.com/blog/why-aesthetics-matter-in-technical-docs-with-richard-oracle/',
    readLabel: 'Listen to the episode',
    thumb: '/img/samples/podcast-document360.webp',
    tags: ['Design and usability'],
  },
  {
    meta: 'Article',
    title: 'The Best Books on Technical Writing: An In-Depth Analysis',
    blurb: 'A survey and analysis of the field’s most useful books on the craft of technical writing.',
    href: 'https://richardrabil.com/2024/08/18/the-best-books-on-technical-writing-an-in-depth-analysis/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/best-books.webp',
    tags: ['Writing craft'],
  },
  {
    meta: 'Article',
    title: "There's No Such Thing as an Optimal Technical Writer to Developer Ratio",
    blurb: 'Why staffing ratios are a poor proxy for whether a documentation team is actually working.',
    href: 'https://richardrabil.com/2023/12/04/theres-no-such-thing-as-an-optimal-technical-writer-to-developer-ratio/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/writer-ratio.webp',
    tags: ['Teams and hiring'],
  },
  {
    meta: 'Article',
    title: 'On Aesthetics, Usability, and Technical Writing',
    blurb: 'Further research into how aesthetics and usability intersect with technical writing.',
    href: 'https://richardrabil.com/2023/05/17/notes-on-further-research-into-aesthetics-and-usability-and-what-it-means-for-technical-writers/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/aesthetics-usability.webp',
    tags: ['Design and usability'],
  },
  {
    meta: 'Article',
    title: 'Do Technical Writers Dream of Arbortext Editor?',
    blurb: 'A detailed analysis of the strengths and weaknesses of one of the most widely-used DITA XML authoring tools in the industry.',
    href: 'https://richardrabil.com/2018/08/10/do-technical-writers-dream-of-arbortext-editor/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/arbortext-dream.webp',
    tags: ['Authoring tools'],
  },
  {
    meta: 'Article · TechWhirl',
    title: 'How to Be an Amazing Tech Comm Job Applicant: Tips from a Tech Comm Hiring Manager',
    blurb: 'Hiring-manager advice for standing out as a technical writing job applicant.',
    href: 'https://techwhirl.com/how-to-be-amazing-tech-comm-job-applicant-tips-tech-comm-hiring-manager/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/glasses-envelope.webp',
    tags: ['Teams and hiring'],
  },
  {
    meta: 'Article · TechWhirl',
    title: 'Evaluating Writing Samples: Strategies for TechComm Hiring Managers',
    blurb: 'Practical strategies for evaluating writing samples when hiring technical writers.',
    href: 'https://techwhirl.com/evaluating-writing-samples-strategies-techcomm-hiring-managers/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/peacock.webp',
    tags: ['Teams and hiring'],
  },
];

// Every tag used on a card, sorted A to Z, for the filter chips.
export const allTags = [
  ...new Set(
    [technicalWriting, iaKm, aiKnowledge, careerCraft].flatMap((items) =>
      items.flatMap((item) => item.tags || [])
    )
  ),
].sort((a, b) => a.localeCompare(b));
