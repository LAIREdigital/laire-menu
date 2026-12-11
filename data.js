// LAIRE service menu data.
// Sources:
//   LAIRE - Playbook Q2 2026 (current tabs, not OLD/TBD)
//   HubSpot Master Planning Doc, tab "HubSpot Onboarding Task Catalog  Combined"
// Steps are pipe separated. dp = Delivery Points (null = custom quote).
// days = typical turnaround in days from the Playbook Duration column.

window.PLAYBOOK = [
  {
    cat: "Account & Project Management",
    blurb: "Ongoing management, syncs and planning that keep the work moving.",
    items: [
      { n: "Account Management, Weekly Sync", dp: 15, days: 25, d: "Dedicated account manager with a weekly sync call and sprint management.", steps: "Account management for the sprint|Recurring sync call x4" },
      { n: "Account Management, Biweekly Sync", dp: 10, days: 25, d: "Dedicated account manager with a sync call every other week.", steps: "Account management for the sprint|Recurring sync call x2" },
      { n: "Account Management, Monthly Sync", dp: 5, days: 25, d: "Dedicated account manager with one monthly sync call.", steps: "Account management for the sprint|Recurring sync call x1" },
      { n: "Project Management, Weekly Sync", dp: 6, days: 25, d: "Project manager runs timelines and tasks, weekly check-in.", steps: "Project management for the sprint|Recurring sync call x4" },
      { n: "Project Management, Biweekly Sync", dp: 5, days: 25, d: "Project manager runs timelines and tasks, check-in every other week.", steps: "Project management for the sprint|Recurring sync call x2" },
      { n: "Project Management, Monthly Sync", dp: 4, days: 25, d: "Project manager runs timelines and tasks, monthly check-in.", steps: "Project management for the sprint|Recurring sync call x1" },
      { n: "Quarterly Planning", dp: 3, days: 20, d: "Quarterly goals, deliverables plan and content plan, approved by you.", steps: "Define quarterly goals|Create quarterly deliverables plan (account manager)|Create quarterly content plan (content manager)|Strategic review (account director)|Client approval" },
      { n: "Quarterly Reporting", dp: 6, days: 10, d: "Quarterly report on SEO, traffic, leads, revenue and content, plus an SEO report.", steps: "Create SEO report (content manager)|Create quarterly report: SEO, traffic, leads, revenue, content|Strategic review (account director)" }
    ]
  },
  {
    cat: "Strategy & Research",
    blurb: "Know the buyer and the market before spending on content or ads.",
    items: [
      { n: "Persona Interviews", dp: 2, days: 10, d: "Interview a real customer and pull out what drives their buying decisions. Per interview.", steps: "Prepare persona interview|Persona interview call|Extract key insights" },
      { n: "Persona Profile Development", dp: 2, days: 5, d: "Build a buyer persona profile from interviews and research. Per persona.", steps: "Develop persona profile|Strategic review" },
      { n: "Persona Documentation", dp: 3, days: 10, d: "A designed persona document your whole team can use.", steps: "Design persona document|Quality review|Client approval|Package and deliver" },
      { n: "Competitor & Market Research", dp: 5, days: 20, d: "Research on competitors and your market, with findings you can act on.", steps: "Conduct competitor/market research|Strategic review|Brand/design review|Client approval of findings" },
      { n: "Topic Ideation", dp: 1, days: 5, d: "A prioritized list of content topics mapped to your goals.", steps: "Topic ideation for the month" }
    ]
  },
  {
    cat: "SEO",
    blurb: "Get found in search and in AI answers.",
    items: [
      { n: "SEO Audit & Strategy", dp: 3, days: 5, d: "Technical, on-page and off-page analysis with a plan to fix and grow.", steps: "Comprehensive technical, on-page and off-page analysis" },
      { n: "Keyword Research", dp: 2, days: 5, d: "Current keywords, SERP features and new opportunities.", steps: "Keyword research for the month" },
      { n: "Keyword Competitor Gaps", dp: 2, days: 5, d: "Keywords your competitors rank for that you don't, and what to do about it.", steps: "Competitive keyword gaps and opportunities" },
      { n: "Keyword Core Page Tracking", dp: 2, days: 5, d: "Monthly ranking reports for your core pages.", steps: "Monthly ranking report for core pages" },
      { n: "SEO Site Health Fixes", dp: 2, days: 5, d: "A sheet of recommended technical fixes for site health.", steps: "Google Sheet with recommended fixes" },
      { n: "Optimize Google Business Profile", dp: 2, days: 5, d: "Tune your Google Business Profile for local searches.", steps: "Optimize for location-based searches" },
      { n: "SEO Reporting", dp: 2, days: 5, d: "Quarterly SEO report using GA4, Search Console and Semrush.", steps: "Quarterly report using GA4, GSC and Semrush" }
    ]
  },
  {
    cat: "Blog",
    blurb: "Blog posts that rank and convert, written by us or polished from yours.",
    items: [
      { n: "Blog Post, Written by LAIRE", dp: 8, days: 20, d: "Full blog post: brief, writing, editing, graphics, CMS load and publish.", steps: "Create creative brief|Review creative brief|Write blog draft|Edit draft and add graphic ideas|Create graphics (featured image plus 1 to 2 content graphics)|Client copy and graphics approval|Load blog in CMS|Strategic review|Client approval|Publish and QA" },
      { n: "Blog Re-optimization (ROPS)", dp: 6, days: 15, d: "Refresh an existing post with current keyword and analytics data.", steps: "Research keywords and analytics, update content|Strategic review|Create graphics|Client copy and graphics approval|Load blog in CMS|Strategic review|Client approval|Publish and QA" },
      { n: "Blog Audit", dp: 6, days: 5, d: "Review of your blog: what's working, what to fix, what to retire.", steps: "Blog audit for the month" },
      { n: "Client-Written Blog, Graphics by LAIRE", dp: 3, days: 15, d: "You write it. We optimize, edit, design graphics, load and publish.", steps: "Keyword optimization and editing|Strategic review|Create graphics|Client copy and graphics approval|Load in CMS|Client approval|Publish and QA" },
      { n: "Client-Written Blog", dp: 3, days: 15, d: "You write it. We optimize, edit, load and publish.", steps: "Keyword optimization and editing|Strategic review|Client copy approval|Load blog in CMS|Client approval|Publish and QA" },
      { n: "Client-Written Blog, No CMS Load", dp: 2, days: 20, d: "You write it. We optimize and edit, you publish.", steps: "Keyword optimization and edits|Strategic review" }
    ]
  },
  {
    cat: "Content",
    blurb: "Case studies, podcasts and the interviews that feed them.",
    items: [
      { n: "Case Study", dp: 8, days: 25, d: "Customer success story: research, writing, graphics and publish.", steps: "Research and compile data|Create outline and creative brief|Write case study draft|Edit case study|Strategic review|Client copy review|Create graphics|Client approval|Load in CMS|Publish and QA" },
      { n: "CTA Optimization", dp: 6, days: 10, d: "Review CTA performance, then rewrite, redesign and redeploy.", steps: "Analyze CTA performance|Optimize CTAs (new copy/graphic)|Deploy CTAs (upload to CMS, add to blogs)" },
      { n: "Podcast Production, Two Speakers", dp: 5, days: 25, d: "Outline, record with two speakers, edit, write show notes and publish.", steps: "Research and create podcast outline|Record with speaker 1|Record with speaker 2|Edit audio and video|Write summary and SEO, add related resources|Create podcast graphics|Load podcast in HubSpot|Publish and QA" },
      { n: "Transcribe & Publish Podcast/Vlog", dp: 4, days: 10, d: "Transcribe your episode, optimize for SEO and publish.", steps: "Transcribe podcast/vlog|Review and optimize content plus SEO|Load in CMS and add metadata|Publish and QA" },
      { n: "Publish Podcast/Vlog", dp: 3, days: 8, d: "Optimize and publish an episode you already recorded.", steps: "Review and optimize content plus SEO|Load in CMS and add metadata|Publish and QA" },
      { n: "Content Interview", dp: 2, days: 10, d: "60 minute interview with your expert to source content.", steps: "Prepare content interview|60 minute content interview call|Extract key insights" }
    ]
  },
  {
    cat: "Content Offers",
    blurb: "Premium downloadable offers (guides, eBooks, checklists) that turn visitors into leads.",
    items: [
      { n: "Premium Content Offer: Creation", dp: 10, days: 40, d: "A designed, gated offer: research, writing, design, covers and CMS load.", steps: "Research and compile data|Create outline and creative brief|Write copy draft|Edit copy|Strategic review|Client approval of copy|Revisions if needed|Create design|Client approval of design|Revisions if needed|Final client approval|Package files and build covers (flat, 3D, mobile)|Load in CMS" },
      { n: "Premium Content Offer: Supporting Assets", dp: 6, days: 25, d: "Landing page, thank-you page, thank-you email and CTA for an offer.", steps: "Write copy for LP, TYP, TYE and CTA|Build landing page, thank-you page, thank-you email|Strategic review|Design CTA|Strategic review of CTA|Client approval|Place and link CTA|Final publish and QA" },
      { n: "Premium Content Offer: Refresh (ROPS)", dp: 7, days: 45, d: "Update an existing offer's copy and design.", steps: "Update offer and supporting copy|Editor review|Strategic review|Client approval of copy|Revisions if needed|Update design|Client approval of design|Revisions if needed|Final client approval|Package files and build covers|Load in CMS" },
      { n: "Premium Content Offer: Refresh Supporting Assets", dp: 5, days: 25, d: "Refresh the landing page, thank-you page, email and CTA for an offer.", steps: "Update copy for LP, TYP, TYE and CTA|Refresh landing page, thank-you page, thank-you email|Strategic review|Refresh CTA design|Strategic review of CTA|Client approval|Place and link CTA|Final publish and QA" },
      { n: "Premium Content Offer: Interview", dp: 2, days: 8, d: "60 minute interview with your expert to source an offer.", steps: "Prepare interview|60 minute interview call|Extract key insights" }
    ]
  },
  {
    cat: "Email",
    blurb: "One-off sends, newsletters, nurture sequences and templates.",
    items: [
      { n: "Nurture Sequence, Complex", dp: 10, days: 25, d: "Multi-email nurture with workflow, for longer or branching journeys.", steps: "Creative brief|Write copy|Strategic review|Client review|Build emails, create workflow|Internal review|Client review|Publishing and link review" },
      { n: "Nurture Sequence, Standard", dp: 7, days: 25, d: "Multi-email nurture with workflow.", steps: "Creative brief|Write copy|Strategic review|Client review|Build emails, create workflow|Internal review|Client review|Publishing and link review" },
      { n: "Email, Complex / Newsletter", dp: 8, days: 25, d: "Newsletter or complex email: copy, design, build, test and send.", steps: "Outline|Write copy|Strategic copy review|Design|Internal design review|Build in HubSpot (or other platform)|Testing, client review|Final QA and publish" },
      { n: "Email, Standard", dp: 6, days: 25, d: "Single marketing email: copy, design asset and send.", steps: "Outline|Write copy|Strategic copy review|Create mockup/design asset|Internal design review|Client review and edits|Final QA and publish" },
      { n: "RSS Email Setup", dp: 6, days: 25, d: "Automated blog digest email with branded header and footer.", steps: "Prepare and customize template|Design header and footer graphics|Client review and launch" },
      { n: "RSS Email Update", dp: 6, days: 25, d: "Refresh graphics and text on your RSS email.", steps: "Update preview graphics and text|Test email, client review, publish" },
      { n: "Email Template, New", dp: 4, days: 25, d: "Design and build a reusable email template.", steps: "Creative brief|Design and build template|Internal design review|Client review and edits|Final QA" },
      { n: "Email Template, Update", dp: 4, days: 25, d: "Update an existing email template.", steps: "Creative brief|Update template|Internal design review|Client review and edits|Final QA" },
      { n: "Email / Workflow Optimization", dp: 4, days: 25, d: "Review email analytics and tune a nurture or workflow.", steps: "Review email analytics|Optimize email nurture|Publishing review" }
    ]
  },
  {
    cat: "Social Media",
    blurb: "Monthly social calendars with copy, graphics and scheduling. \"With your team\" means your people write, we edit.",
    items: [
      { n: "Social, 8 Posts / Month", dp: 5, d: "Calendar, copywriting, graphics and scheduling for 8 posts.", steps: "Calendar creation|Copywriting|Strategic review|Graphics, create and review|Client review|Post scheduling and review" },
      { n: "Social, 8 Posts / Month, With Your Team", dp: 5, d: "8 posts written with your team, edited and designed by us.", steps: "Calendar creation|Writing with your team|Editor review|Strategic review|Graphics, create and review|Client review|Post scheduling and review" },
      { n: "Social, 12 Posts / Month", dp: 6, d: "Calendar, copywriting, graphics and scheduling for 12 posts.", steps: "Calendar creation|Copywriting|Strategic review|Graphics, create and review|Client review|Post scheduling and review" },
      { n: "Social, 12 Posts / Month, With Your Team", dp: 6, d: "12 posts written with your team, edited and designed by us.", steps: "Calendar creation|Writing with your team|Editor review|Strategic review|Graphics, create and review|Client review|Post scheduling and review" },
      { n: "Social, 24 Posts / Month", dp: 10, d: "Calendar, copywriting, graphics and scheduling for 24 posts.", steps: "Calendar creation|Copywriting|Strategic review|Graphics, create and review|Client review|Post scheduling and review" },
      { n: "Social, 24 Posts / Month, With Your Team", dp: 10, d: "24 posts written with your team, edited and designed by us.", steps: "Calendar creation|Writing with your team|Editor review|Strategic review|Graphics, create and review|Client review|Post scheduling and review" },
      { n: "Social, 36 Posts / Month", dp: 14, d: "Calendar, copywriting, graphics and scheduling for 36 posts.", steps: "Calendar creation|Copywriting|Strategic review|Graphics, create and review|Client review|Post scheduling and review" },
      { n: "Social, 36 Posts / Month, With Your Team", dp: 14, d: "36 posts written with your team, edited and designed by us.", steps: "Calendar creation|Writing with your team|Editor review|Strategic review|Graphics, create and review|Client review|Post scheduling and review" }
    ]
  },
  {
    cat: "Paid Ads",
    blurb: "Search, social and display campaigns plus the landing pages they point to.",
    items: [
      { n: "Paid Search: Strategy, Ads & Setup", dp: 8, d: "Search strategy, ad copy, keywords and campaign launch.", steps: "Create ad strategy and search copy|Strategic review|Client review|Platform, campaigns and keyword setup plus launch" },
      { n: "Paid Social / Display: Strategy, Creative & Setup", dp: 8, d: "Channel strategy, ad copy, ad graphics and campaign launch.", steps: "Create ad strategy and copy|Strategic review|Design ad graphics|Client review|Platform, campaigns and creative setup plus launch" },
      { n: "Ad Landing Page", dp: 8, d: "Landing page, thank-you page and thank-you email for a campaign.", steps: "Write copy for LP, TYP, TYE|Build LP, TYP, TYE|Internal review|Client review|Final QA" },
      { n: "Ad Management", dp: 8, d: "Ongoing campaign management and optimization. Per platform, per sprint.", steps: "Ad management for the platform and sprint" }
    ]
  },
  {
    cat: "Design & Brand",
    blurb: "Logos, brand guides, presentations, print and campaign creative.",
    items: [
      { n: "Logo Design", dp: 26, d: "Custom logo with two design rounds and presentations.", steps: "Create creative brief|Design logo, round 1|Create logo presentation|Present to client, round 1|Design logo, round 2|Create logo presentation, round 2|Present to client, round 2|Prepare files and package assets" },
      { n: "Designed Asset (Written + Designed)", dp: 22, d: "A full asset from scratch: writing, editing, design, print and digital files.", steps: "Create creative brief|Writing|Editor review|Strategic review|Client copy review and revisions|Design asset|Client design review and revisions|Final client review|Package files for print and digital|Deliver asset" },
      { n: "Brand & Style Guide", dp: 14, d: "Brand and style guide, designed and presented.", steps: "Create creative brief|Design brand and style guide|Internal review and revisions|Present brand and style guide" },
      { n: "Presentation Design", dp: 12, d: "Designed PowerPoint deck from your outline.", steps: "Create creative brief and outline|Design PowerPoint|Client review and revisions|Package assets" },
      { n: "Content Offer Redesign, Long", dp: 12, d: "Redesign a long offer (eBook, guide).", steps: "Offer (re)design|Client review|Revisions and package assets" },
      { n: "Content Offer Redesign, Standard", dp: 8, d: "Redesign a standard-length offer.", steps: "Offer (re)design|Client review|Revisions and package assets" },
      { n: "Ad Campaign Design, Copy + Graphics", dp: 8, d: "We write the ad copy and design the graphics.", steps: "Create creative brief|Write ad copy and graphic text|Design ad graphics|Client review and revisions|Package assets" },
      { n: "Ad Campaign Design, External Designer", dp: 8, d: "We brief and manage an outside designer for your campaign.", steps: "Creative brief and external coordination|Client review and revisions|Package assets" },
      { n: "Custom Graphic", dp: 8, d: "A one-off custom graphic.", steps: "Create graphic|Client review|Final revisions and package assets" },
      { n: "Trade Show Graphics", dp: 7, d: "Booth and event graphics.", steps: "Design asset|Client review and revisions|Package assets" },
      { n: "Print Ad", dp: 7, d: "Print ad copy and design.", steps: "Write and finalize ad copy|Design ad graphics|Client review|Client edits|Package and deliver" },
      { n: "Branding Workshop", dp: 6, d: "Working session to define your brand, plus internal strategy follow-up.", steps: "Branding workshop meeting|Internal branding strategy meeting" },
      { n: "CTA Suite", dp: 4, d: "Set of call-to-action copy and graphics, placed on your site.", steps: "Write and review CTA copy|Design graphics and internal review|Client review|Upload and place CTAs" },
      { n: "Photoshoot Coordination", dp: 4, d: "We brief and book a photographer, then edit and place the images.", steps: "Creative brief and coordinate booking|Edit and place imagery|Prepare files and package assets" },
      { n: "Canva Templates", dp: 3, d: "Branded Canva templates your team can reuse.", steps: "Template design|Internal review|Client review|Client delivery" },
      { n: "Print Asset Design", dp: 2, d: "Design a print piece from your finished copy.", steps: "Design asset|Client review and revisions|Final client review|Package files for print and digital|Deliver asset" }
    ]
  },
  {
    cat: "Video",
    blurb: "Plan, produce and edit video with outside production partners.",
    items: [
      { n: "Video Planning", dp: 8, d: "Brief, outline and storyboard, then hand-off to the production partner.", steps: "Create creative brief and outline|Plan storyboard|Review and revisions|Coordinate with external implementer" },
      { n: "Video Editing (External Editor)", dp: 8, d: "We brief and manage an outside editor, then publish.", steps: "Create creative brief and outline|Send to external editor|Review and revisions|Client review, package assets, publish" }
    ]
  },
  {
    cat: "Website",
    blurb: "New pages, modules, refreshes and fixes on your existing site.",
    items: [
      { n: "New Page Design", dp: 12, d: "New page from outline to live: copy, layout, graphics and development.", steps: "Create content outline|Write draft copy|Strategic copy review|Page layout, design, graphics|Client review and revisions|Coordinate development|Finalize copy and images|Publish, live review and QA" },
      { n: "Website Adjustments", dp: 9, d: "Fix or update a module or issue on a page.", steps: "Update module|Coordinate development if needed|QA: review, link check, connection" },
      { n: "New Module Design", dp: 8, d: "Design and build a new reusable page module.", steps: "Design module|Strategic review|Coordinate development|Update page|Client review and revisions|Publish and QA" },
      { n: "Page Re-optimization (ROPS)", dp: 8, d: "Refresh a page with current keywords and analytics.", steps: "Create creative brief|Keywords, analytics, content update|Create page graphics if needed|Place copy and update layout|Strategic review|Client review and revisions|Publish and QA" },
      { n: "Clone New Page", dp: 6, d: "New page built from an existing template.", steps: "Clone template and update page flow|Review and edit copy|Place copy and final design needs|Client review and updates|Publish and QA" },
      { n: "Update Site Imagery", dp: 4, d: "Edit and place new images on a page.", steps: "Image edit and placement" }
    ]
  },
  {
    cat: "Data & Business Intelligence",
    blurb: "Reporting, data and BI consulting.",
    items: [
      { n: "BI & Data Consulting", dp: 20, days: 25, d: "Monthly business intelligence and data consulting with recurring syncs.", steps: "Account management for the sprint|BI and data consulting for the sprint|Recurring sync call x2" },
      { n: "BI & Data Onboarding", dp: 8, days: 25, d: "Get set up: tools, system access and onboarding sync.", steps: "Account onboarding|Onboarding sync call|Set up project and management tools|Get access to systems" }
    ]
  },
  {
    cat: "Programs",
    blurb: "Larger engagements, scoped and quoted per client.",
    items: [
      { n: "Marketing Action Plan (MAP)", dp: null, d: "A full marketing plan: goals and benchmarks, personas, competition, messaging, and a channel-by-channel plan, presented as a designed deck.", steps: "Project management, months 1 and 2|Kickoff, goals and benchmarks|Personas (up to 5 interviews)|Competition|Messaging and remarkables|Marketing plan: paid media, keywords, content and buyer journey, social, email, website, engagement proposal|Deck design|Deck finalization|Final presentation and HubSpot demo|Add-ons: month 3 project management, extra persona interviews" },
      { n: "Website Redesign", dp: null, d: "Full redesign on HubSpot: planning, content, design, development, migration, QA and launch.", steps: "Project management (monthly)|Kickoff: analytics, project setup, document current site|Content planning and sitemap|Content outlines|Home page concept design (2 rounds)|Site design in batches|Final design approval|Client content revision and SEO|Custom content (if needed)|SEO and URL mapping|Development|Blog migration (if needed)|Quality assurance|Pre-launch|Launch: DNS, go-live, analytics|Post-launch handoff" }
    ]
  }
];

// HubSpot onboarding catalog.
// Line format: Hub|Category|Tier|Complexity|DP|Task ID|Task
window.HUBSPOT_RAW = `
General|Account Setup|Starter+|Basic|1|HS-0001|Invite new users, audit existing users
General|Account Setup|Starter+|Basic|2|HS-0002|Update permissions and permission sets
General|Account Setup|Starter+|Basic|1|HS-0003|Create and manage teams
General|Account Setup|Starter+|Basic|1|HS-0004|Customize default language, time zone and currency
General|Account Setup|Starter+|Basic|2|HS-0005|Set up company branding
General|Account Setup|Starter+|Basic|1|HS-0006|Turn on data privacy settings
General|Account Setup|Starter+|Basic|1|HS-0007|Enable and manage AI settings
General|CRM Basics|Starter+|Basic|2|HS-0161|Basic object overview (contacts, companies, deals, tickets)
General|CRM Basics|Starter+|Basic|2|HS-0162|Basic record customization
General|CRM Basics|Starter+|Basic|2|HS-0163|Object custom views
General|CRM Basics|Starter+|Basic|2|HS-0164|Required fields for entry
General|CRM Basics|Starter+|Basic|2|HS-0168|Object tagging
General|CRM Database Setup|Enterprise|Basic|2|HS-0008|Configure standard objects
General|CRM Database Setup|Starter+|Basic|1|HS-0009|Customize property field types
General|CRM Database Setup|Starter+|Basic|1|HS-0010|Filter and create saved views
General|CRM Database Setup|Starter+|Basic|1|HS-0011|Build active and static lists
General|CRM Database Setup|Professional / Enterprise|Basic|2|HS-0012|Create and use association labels
General|CRM Database Setup|Starter+|Basic|1|HS-0013|Customize record layout and preview sidebars
General|CRM Database Setup|Enterprise|Intermediate|4|HS-0088|Configure custom objects
General|Reporting|Starter+|Basic|1|HS-0014|Pre-built standard reports from the library
General|Reporting|Starter+|Basic|1|HS-0015|Share and export reports via email or Slack
General|Reporting|Professional / Enterprise|Intermediate|3|HS-0016|Create custom single and multi-object reports
General|Reporting|Starter+|Intermediate|3|HS-0017|Build and customize dashboards
General|Reporting|Starter+|Advanced|5|HS-0018|Tool-specific analytics (emails, forms, feedback)
General|Reporting|Starter+|Basic|1|HS-0019|Set up tracking code on external pages
General|Reporting|Professional / Enterprise|Intermediate|4|HS-0020|Set up sales forecasts and revenue goals
General|Automation|Starter+|Basic|1|HS-0021|Basic automation in forms
General|Automation|Starter+|Intermediate|3|HS-0022|Pipeline-based automation (deals, tickets, leads)
General|Automation|Professional / Enterprise|Intermediate|3|HS-0023|Build workflows with enrollment triggers and actions
General|Automation|Professional / Enterprise|Intermediate|3|HS-0024|Automate record creation and enrichment
General|Automation|Professional / Enterprise|Basic|2|HS-0025|Connect workflows to Google Sheets
General|Security & Governance|Starter|Intermediate|3|HS-0174|Super Admin ownership and backup admin process
General|Security & Governance|Starter|Intermediate|3|HS-0175|Authentication policy: 2FA, SSO and approved login methods
General|Security & Governance|Starter|Intermediate|3|HS-0176|Configure Security Center and audit log access
General|Security & Governance|Starter|Intermediate|3|HS-0177|Asset access permissions by team
General|Security & Governance|Starter|Intermediate|3|HS-0178|Review sensitive data settings
General|Security & Governance|Starter|Intermediate|3|HS-0179|AI governance policy and approved AI use cases
Account Management|Account Management|Starter+|Basic|4|HS-0158|Regular weekly sync
Account Management|Account Management|Starter+|Basic|2|HS-0156|Monthly account management
Account Management|Account Management|Starter+|Basic|2|HS-0157|Workshop meeting
Training|Adoption & Enablement|Starter|Intermediate|3|HS-0195|Email logging policy and tracking vs logging training
Training|Adoption & Enablement|Starter|Intermediate|3|HS-0196|Adoption dashboard for user activity and tool usage
Training|Adoption & Enablement|Starter|Intermediate|3|HS-0197|Onboarding checklist for project management
Marketing Hub|Ads|Starter+|Basic|1|HS-0026|Connect Google, Facebook and LinkedIn ad accounts
Marketing Hub|Ads|Starter+|Intermediate|3|HS-0027|Create audiences and ad campaigns
Marketing Hub|Ads|Starter+|Basic|2|HS-0172|Basic ad management
Marketing Hub|Campaigns & Attribution|Starter+|Basic|2|HS-0028|Basic campaigns
Marketing Hub|Campaigns & Attribution|Starter|Intermediate|4|HS-0186|Enable, validate and troubleshoot ad auto-tracking
Marketing Hub|Campaigns & Attribution|Starter|Intermediate|3|HS-0187|UTM and campaign naming governance
Marketing Hub|Campaigns & Attribution|Starter|Intermediate|3|HS-0188|Associate campaigns with HubSpot assets and external pages
Marketing Hub|Email Marketing|Starter+|Basic|2|HS-0029|Set up email subscription types
Marketing Hub|Email Marketing|Starter+|Basic|1|HS-0030|Build and send marketing emails
Marketing Hub|Email Marketing|Professional / Enterprise|Basic|1|HS-0031|A/B test emails
Marketing Hub|Email Deliverability|Starter|Basic|1|HS-0180|Connect and authenticate email sending domain
Marketing Hub|Email Deliverability|Starter|Basic|1|HS-0181|Validate DKIM, SPF and DMARC
Marketing Hub|Email Deliverability|Starter|Intermediate|3|HS-0182|Sender address and from-name governance
Marketing Hub|Email Deliverability|Starter|Intermediate|3|HS-0183|BIMI readiness for verified brand logo
Marketing Hub|Email Deliverability|Starter|Intermediate|3|HS-0184|Deliverability baseline and monitoring process
Marketing Hub|Email Deliverability|Starter|Intermediate|3|HS-0185|Unsubscribe and subscription type governance
Marketing Hub|Forms & Conversion|Starter+|Basic|1|HS-0032|Create and customize forms
Marketing Hub|Forms & Conversion|Starter+|Basic|1|HS-0033|Embed forms on HubSpot or external sites
Marketing Hub|Forms & Conversion|Starter+|Basic|1|HS-0034|Track form submissions and conversions
Marketing Hub|Forms & Conversion|Starter|Intermediate|2|HS-0189|Multi-step form usage and conversion strategy
Marketing Hub|Forms & Conversion|Starter|Intermediate|2|HS-0190|Hidden field and source capture strategy
Marketing Hub|Forms & Conversion|Starter|Intermediate|2|HS-0191|QA embedded forms on external pages
Marketing Hub|Social Media|Starter+|Basic|1|HS-0035|Connect social accounts
Marketing Hub|Social Media|Starter+|Basic|1|HS-0036|Create, schedule and publish social posts
Marketing Hub|Social Media|Starter+|Basic|1|HS-0037|Monitor social inbox streams
Marketing Hub|Personalization|Starter+|Basic|2|HS-0171|Basic personalization tokens
Sales Hub|Calling|Starter+|Basic|2|HS-0038|Enable HubSpot or third-party calling
Sales Hub|Calling|Starter+|Basic|1|HS-0039|Record and review calls
Sales Hub|Calling|Professional / Enterprise|Basic|1|HS-0040|Basic call playbooks
Sales Hub|Pipeline & Lifecycle|Starter+|Basic|2|HS-0041|Customize deal pipelines and stages
Sales Hub|Pipeline & Lifecycle|Starter+|Basic|2|HS-0166|Basic pipeline, stage, deal and lifecycle setup
Sales Hub|Meetings|Starter+|Basic|1|HS-0042|Create and share scheduling pages
Sales Hub|Meetings|Starter+|Basic|1|HS-0043|Log meetings from records
Sales Hub|Email & Calendar|Starter+|Basic|1|HS-0159|Connect Gmail/Outlook inbox and calendar, email health reporting
Sales Hub|Sales Enablement|Starter+|Basic|1|HS-0044|Install and use HubSpot Sales extensions
Sales Hub|Sales Enablement|Starter+|Basic|1|HS-0045|Build email templates and snippets
Sales Hub|Sales Enablement|Starter+|Basic|2|HS-0160|Basic templates and snippets
Sales Hub|Sales Workspace|Starter+|Basic|2|HS-0046|Notifications for lead revisit alerts
Sales Hub|Sales Workspace|Starter+|Basic|1|HS-0047|Basic sales workspace
Sales Hub|Sequences|Professional / Enterprise|Intermediate|3|HS-0048|Create and manage sequences
Sales Hub|Sequences|Professional / Enterprise|Intermediate|3|HS-0049|Enroll contacts in sequences
Service Hub|Chat|Starter+|Basic|1|HS-0050|Live chat and bot flows for support
Service Hub|Chat|Starter+|Basic|2|HS-0165|Basic chatbot and live chat
Service Hub|Customer Feedback|Professional / Enterprise|Basic|1|HS-0051|Customer satisfaction and NPS surveys
Service Hub|Inbox & Help Desk|Starter+|Basic|2|HS-0052|Set up Conversations Inbox and connect channels
Service Hub|Inbox & Help Desk|Starter+|Basic|1|HS-0053|Track conversations and ticket resolution
Service Hub|Knowledge Base|Professional / Enterprise|Basic|2|HS-0054|Configure knowledge base
Service Hub|Ticketing|Starter+|Basic|2|HS-0055|Edit ticket pipelines and statuses
Content Hub|AI & Content Remix|Starter+|Basic|1|HS-0056|AI (Breeze) for content generation
Content Hub|AI & Content Remix|Starter+|Basic|1|HS-0057|Repurpose content with content remix
Content Hub|Blog|Starter+|Basic|1|HS-0058|Blog settings and authors
Content Hub|Blog|Starter+|Basic|1|HS-0059|Blog subscription notifications
Content Hub|Domains|Starter+|Basic|2|HS-0060|Connect domain and subdomains
Content Hub|Domains|Starter+|Basic|2|HS-0167|Branded domain setup for CMS pages
Content Hub|Files & Media|Starter+|Basic|1|HS-0061|Upload and manage images and video
Content Hub|Optimization & Testing|Professional / Enterprise|Basic|1|HS-0062|Smart content and A/B testing
Content Hub|SEO|Starter+|Basic|1|HS-0063|Optimize content with HubSpot SEO recommendations
Content Hub|SEO|Starter+|Basic|1|HS-0064|Set up topic clusters
Content Hub|SEO|Starter+|Basic|2|HS-0173|Basic SEO recommendations
Content Hub|Themes & Templates|Starter+|Intermediate|3|HS-0065|Theme, templates and page layouts
Content Hub|Website & Landing Pages|Starter+|Basic|2|HS-0066|Basic website pages, landing pages, KB articles or blog posts
Content Hub|Analytics|Starter+|Basic|2|HS-0170|Basic website analytics
Commerce Hub|Commerce Setup|Starter+|Intermediate|3|HS-0067|Enable quotes, invoices and payments
Commerce Hub|Commerce Setup|Starter+|Intermediate|3|HS-0068|Configure payments and payment methods
Commerce Hub|Commerce Setup|Starter+|Basic|2|HS-0169|Multiple currencies
Commerce Hub|Products & Pricing|Starter+|Basic|1|HS-0069|Create product library
Commerce Hub|Products & Pricing|Starter+|Intermediate|3|HS-0070|Multi-currency pricing
Commerce Hub|Quotes & CPQ|Professional / Enterprise|Basic|1|HS-0071|Customize quote templates
Commerce Hub|Quotes & CPQ|Professional / Enterprise|Intermediate|3|HS-0072|Quote approval workflows
Commerce Hub|Quotes & CPQ|Starter+|Basic|2|HS-0073|Connect quotes to deal stages
Commerce Hub|Subscriptions & Billing|Starter+|Intermediate|3|HS-0074|Subscriptions and recurring billing
Commerce Hub|Subscriptions & Billing|Starter+|Intermediate|3|HS-0075|Revenue recognition tracking
Data Hub|Data Governance|Review Subscription|Basic|2|HS-0076|Data standards and naming conventions
Data Hub|Data Governance|Review Subscription|Advanced|5|HS-0077|Data validation rules
Data Hub|Data Governance|Review Subscription|Intermediate|3|HS-0078|Required property logic
Data Hub|Data Governance|Review Subscription|Advanced|5|HS-0079|Duplicate management rules
Data Hub|Data Governance|Review Subscription|Basic|2|HS-0080|Audit unused properties
Data Hub|Data Governance|Review Subscription|Intermediate|3|HS-0081|Lifecycle stage enforcement
Data Hub|Data Quality Automation|Review Subscription|Basic|2|HS-0082|Standardize field formats (phone, country, state)
Data Hub|Data Quality Automation|Review Subscription|Advanced|5|HS-0089|Stale record policy and archiving
Data Hub|Data Sync & Data Sets|Review Subscription|Basic|2|HS-0083|Connect external data sources
Data Hub|Data Sync & Data Sets|Review Subscription|Basic|2|HS-0084|Data sync mappings and rules
Data Hub|Data Sync & Data Sets|Review Subscription|Basic|1|HS-0085|Normalize field mappings
Data Hub|Data Sync & Data Sets|Review Subscription|Intermediate|3|HS-0086|Calculated properties
Data Hub|Data Sync & Data Sets|Review Subscription|Basic|1|HS-0087|Rollup properties
Data Hub|Advanced Data Modeling|Review Subscription|Advanced|5|HS-0090|Object relationship and association architecture
Data Hub|Advanced Data Modeling|Review Subscription|Advanced|5|HS-0091|Parent/child company hierarchy
Data Hub|Advanced Data Modeling|Enterprise|Advanced|5|HS-0092|Multi-object reporting datasets
Data Hub|CRM Architecture & Governance|Starter|Intermediate|3|HS-0093|Required properties by lifecycle and pipeline stage
Data Hub|CRM Architecture & Governance|Starter|Intermediate|3|HS-0094|Property naming conventions and group structure
Data Hub|CRM Architecture & Governance|Starter|Intermediate|3|HS-0095|Document protected default properties
Data Hub|CRM Architecture & Governance|Starter|Intermediate|3|HS-0096|Unique ID strategy for imports and integrations
Data Hub|CRM Architecture & Governance|Starter|Intermediate|3|HS-0097|Lifecycle stage governance and rollback rules
Data Hub|CRM Architecture & Governance|Starter|Intermediate|3|HS-0098|Record ownership assignment rules
Reporting|Executive Reporting & BI|Starter|Intermediate|3|HS-0192|Assess Snowflake Data Share or warehouse reporting
Reporting|Executive Reporting & BI|Starter|Intermediate|3|HS-0193|Executive KPI dictionary
Reporting|Executive Reporting & BI|Starter|Intermediate|3|HS-0194|Report filter rules and dashboard QA checklist
Integrations|Native Integrations|Professional / Enterprise|Advanced|5|HS-0099|Connect Salesforce
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0100|Connect Airtable
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0101|Connect Shopify
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0102|Connect QuickBooks
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0103|Connect Microsoft Teams
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0104|Connect Slack
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0105|Connect Zoom
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0106|Connect Google Workspace or Outlook
Integrations|Native Integrations|Review Subscription|Advanced|5|HS-0107|Connect another native integration
Integrations|Middleware / iPaaS|Review Subscription|Advanced|5|HS-0108|Configure Make scenarios
Integrations|Middleware / iPaaS|Professional / Enterprise|Advanced|5|HS-0109|Configure Zapier workflows
Integrations|Middleware / iPaaS|Review Subscription|Advanced|5|HS-0110|Connect Hightouch
Integrations|Middleware / iPaaS|Review Subscription|Basic|2|HS-0111|Define sync logic
Integrations|Middleware / iPaaS|Review Subscription|Intermediate|4|HS-0112|Error monitoring
Integrations|Middleware / iPaaS|Review Subscription|Intermediate|4|HS-0113|Logging and retry logic
Integrations|API & Custom Integrations|Review Subscription|Basic|1|HS-0114|Private app tokens
Integrations|API & Custom Integrations|Review Subscription|Intermediate|4|HS-0115|Define API scopes
Integrations|API & Custom Integrations|Review Subscription|Intermediate|3|HS-0116|Map object schemas
Integrations|API & Custom Integrations|Review Subscription|Advanced|6|HS-0117|Configure data warehouse
Integrations|API & Custom Integrations|Review Subscription|Advanced|5|HS-0118|Webhook subscriptions
Integrations|API & Custom Integrations|Review Subscription|Advanced|5|HS-0119|Test connections
Integrations|API & Custom Integrations|Review Subscription|Advanced|5|HS-0120|Rate limit protections
Integrations|Integration Governance|Review Subscription|Intermediate|3|HS-0121|System of record per object
Integrations|Integration Governance|Review Subscription|Intermediate|3|HS-0122|Sync conflict resolution rules
Integrations|Integration Governance|Review Subscription|Advanced|5|HS-0123|Sandbox testing plan
Integrations|Integration Governance|Review Subscription|Advanced|6|HS-0124|Field mapping matrix
Integrations|Integration Governance|Review Subscription|Advanced|5|HS-0125|Monitoring dashboards
Integrations|Integration Governance|Starter|Intermediate|1|HS-0126|Document integration owner and vendor support path
Integrations|Integration Governance|Starter|Intermediate|3|HS-0127|Sync error triage process
Integrations|Integration Governance|Starter|Intermediate|3|HS-0128|Track integration API usage and limits
Integrations|Integration Governance|Starter|Intermediate|3|HS-0129|Connected app decommissioning process
Migration|Pre-Migration Planning|Review Subscription|Intermediate|3|HS-0130|Audit source CRM
Migration|Pre-Migration Planning|Review Subscription|Intermediate|3|HS-0131|Inventory source objects, fields and dependencies
Migration|Pre-Migration Planning|Review Subscription|Intermediate|3|HS-0132|Migration mapping workbook and import spec
Migration|Pre-Migration Planning|Review Subscription|Intermediate|3|HS-0133|Duplicate handling per object
Migration|Pre-Migration Planning|Review Subscription|Intermediate|3|HS-0134|Ownership transfer plan
Migration|Schema Migration|Review Subscription|Intermediate|3|HS-0135|Recreate properties
Migration|Schema Migration|Review Subscription|Intermediate|3|HS-0136|Recreate pipelines
Migration|Schema Migration|Review Subscription|Intermediate|3|HS-0137|Recreate lifecycle stages
Migration|Schema Migration|Enterprise|Intermediate|3|HS-0138|Rebuild custom objects
Migration|Schema Migration|Review Subscription|Intermediate|3|HS-0139|Rebuild automation logic
Migration|Data Migration|Review Subscription|Intermediate|3|HS-0140|Clean and normalize source data
Migration|Data Migration|Review Subscription|Intermediate|3|HS-0141|Import contacts and companies
Migration|Data Migration|Review Subscription|Intermediate|3|HS-0142|Import deals and tickets
Migration|Data Migration|Review Subscription|Intermediate|3|HS-0143|Import notes and activities
Migration|Data Migration|Review Subscription|Intermediate|3|HS-0144|Validate associations
Migration|Asset Migration|Review Subscription|Intermediate|3|HS-0145|Migrate lists
Migration|Asset Migration|Review Subscription|Intermediate|3|HS-0146|Migrate forms
Migration|Asset Migration|Review Subscription|Intermediate|3|HS-0147|Migrate email templates
Migration|Asset Migration|Review Subscription|Intermediate|3|HS-0148|Migrate landing pages
Migration|Asset Migration|Review Subscription|Intermediate|3|HS-0149|Migrate CMS assets
Migration|Import Planning & QA|Starter|Intermediate|3|HS-0154|Import error remediation and rollback plan
Migration|Import Planning & QA|Starter|Intermediate|3|HS-0155|Sample import test batch
Migration|QA & Go-Live|Review Subscription|Intermediate|4|HS-0150|Record count reconciliation
Migration|QA & Go-Live|Review Subscription|Intermediate|3|HS-0151|Field validation testing
Migration|QA & Go-Live|Review Subscription|Intermediate|3|HS-0152|Integration re-validation
Migration|QA & Go-Live|Review Subscription|Intermediate|4|HS-0153|Final go-live checklist
`;

window.HUB_BLURBS = {
  "General": "Portal setup, CRM basics, reporting, automation and security. Every account needs these.",
  "Account Management": "Ongoing HubSpot support and working sessions.",
  "Training": "Get your team using HubSpot the right way.",
  "Marketing Hub": "Ads, campaigns, email, forms, social and deliverability.",
  "Sales Hub": "Pipelines, calling, meetings, sequences and sales tools.",
  "Service Hub": "Inbox, tickets, chat, feedback and knowledge base.",
  "Content Hub": "Website, blog, domains, SEO and templates on HubSpot CMS.",
  "Commerce Hub": "Products, quotes, payments and subscriptions.",
  "Data Hub": "Data quality, governance, sync and modeling.",
  "Reporting": "Executive KPIs and BI reporting.",
  "Integrations": "Connect HubSpot to the rest of your stack.",
  "Migration": "Move from another CRM to HubSpot without losing data."
};
