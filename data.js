// LAIRE service menu data.
// Sources:
//   LAIRE - Playbook Q2 2026 (current tabs, not OLD/TBD)
//   Sheet "LAIRE HubSpot services 2027" (tasks, DPs, tabs)
//   HubSpot Master Planning Doc, tab "Enriched Tasks" (IDs, tier, complexity)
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
Communication & strategy|Account management|Starter+|Basic|2|HS-0183|Monthly account management
Communication & strategy|Account management|Starter+|Basic|2|HS-0184|Workshop meeting
Communication & strategy|Account management|||4|HS-X002|Weekly recurring sync (monthly)
General|Account setup|Starter+|Basic|1|HS-0001|Invite new users, audit existing users
General|Account setup|Starter+|Basic|2|HS-0002|Update permissions and sets
General|Account setup|Starter+|Basic|1|HS-0003|Create/manage teams
General|Account setup|Starter+|Basic|1|HS-0004|Customize default language, time zone, and currency
General|Account setup|Starter+|Basic|1|HS-0005|Set up company branding
General|Account setup|Starter+|Basic|1|HS-0006|Turn on data privacy settings
General|Account setup|Starter+|Basic|1|HS-0007|Enable and manage AI settings
General|Automation tasks|Starter+|Intermediate|1|HS-0023|Basic automation in forms
General|Automation tasks|Starter+|Basic|1|HS-0024|Create tasks or notifications based on submissions
General|Automation tasks|Starter+|Intermediate|3|HS-0025|Build workflows with enrollment triggers, actions, and pipeline-based automation (deals, tickets, leads) (up to 3, additional scoped separately)
General|Automation tasks|Starter+|Basic|2|HS-0028|Automate record creation and enrichment
General|Automation tasks|Professional / Enterprise|Intermediate|3|HS-0029|Connect workflows to Google Sheets (up to 3, additional scoped separately)
General|Automation tasks|Professional / Enterprise|Intermediate|3|HS-0030|Test and troubleshoot workflows
General|CRM basics|Starter+|Basic|4|HS-0193|Basic record customization
General|CRM basics|Starter+|Basic|2|HS-0195|Required fields for entry
General|CRM basics|Starter+|Basic|2|HS-0200|Object tagging
General|CRM database setup|Enterprise|Advanced|4|HS-0008|Configure standard/custom objects
General|CRM database setup|Starter+|Basic|2|HS-0010|Customize property field types
General|CRM database setup|Starter+|Basic|2|HS-0011|Filter and create saved views
General|CRM database setup|Starter+|Basic|2|HS-0012|Build active/static lists
General|CRM database setup|Professional / Enterprise|Advanced|1|HS-0013|Create/use association labels
General|CRM database setup|Starter+|Basic|2|HS-0014|Customize record layout and preview sidebars
General|Fundamentals|Starter+|Basic|2|HS-0201|Multiple currencies
General|Reporting tasks|Starter+|Intermediate|1|HS-0015|Pre-built standard reports from the library
General|Reporting tasks|Starter+|Intermediate|1|HS-0016|Share/export reports via email or Slack
General|Reporting tasks|Professional / Enterprise|Intermediate|3|HS-0017|Create custom single/multi-object reports
General|Reporting tasks|Starter+|Intermediate|3|HS-0018|Build and customize dashboards
General|Reporting tasks|Starter+|Intermediate|3|HS-0019|Add filters and external content to dashboards
General|Reporting tasks|Starter+|Intermediate|3|HS-0020|Review built-in analytics for emails, forms, feedback and other tools
General|Reporting tasks|Starter+|Basic|2|HS-0021|Set up tracking code on external pages
General|Reporting tasks|Professional / Enterprise|Basic|2|HS-0022|Set up sales forecasts and revenue goals
General|Security & governance|Starter|Intermediate|3|HS-0206|Define super admin ownership and backup admin process
General|Security & governance|Starter|Intermediate|3|HS-0207|Set up two-factor authentication or single sign-on requirements
General|Security & governance|Starter|Intermediate|3|HS-0208|Configure Security Center access and audit log access
General|Security & governance|Starter|Intermediate|3|HS-0209|Define asset access permissions by team
General|Security & governance|Starter|Intermediate|3|HS-0210|Review Sensitive Data settings and recommendations
General|Security & governance|Starter|Intermediate|3|HS-0211|Create AI governance policy and approved AI use cases
General|Security & governance|Starter|Intermediate|3|HS-0212|Configure passkey/login method policy
Integrations|API & custom integrations|Review Subscription|Advanced|1|HS-0141|Create private app tokens
Integrations|API & custom integrations|Review Subscription|Advanced|4|HS-0142|Define API scopes
Integrations|API & custom integrations|Review Subscription|Advanced|3|HS-0143|Map object schemas
Integrations|API & custom integrations|Review Subscription|Advanced|6|HS-0144|Configure data warehouse
Integrations|API & custom integrations|Review Subscription|Advanced|4|HS-0145|Configure webhook subscriptions
Integrations|API & custom integrations|Review Subscription|Advanced|4|HS-0146|Test connections
Integrations|API & custom integrations|Review Subscription|Advanced|4|HS-0147|Set rate limit protections
Integrations|Integration governance|Review Subscription|Advanced|3|HS-0148|Define system of record per object
Integrations|Integration governance|Review Subscription|Advanced|2|HS-0149|Create sync conflict resolution rules
Integrations|Integration governance|Review Subscription|Advanced|4|HS-0150|Establish sandbox testing plan
Integrations|Integration governance|Review Subscription|Advanced|6|HS-0151|Document field mapping matrix
Integrations|Integration governance|Review Subscription|Advanced|4|HS-0152|Create monitoring dashboards (up to 3, additional scoped separately)
Integrations|Integration governance|Starter|Intermediate|1|HS-0244|Document integration owner and vendor support path
Integrations|Integration governance|Starter|Intermediate|3|HS-0245|Define sync error triage process for Salesforce or major integrations
Integrations|Integration governance|Starter|Intermediate|3|HS-0246|Track integration API usage and limits
Integrations|Integration governance|Starter|Intermediate|3|HS-0247|Define connected app removal and decommissioning process
Integrations|Middleware/integration platform as a service|Review Subscription|Advanced|4|HS-0135|Configure Make (Integromat) scenarios
Integrations|Middleware/integration platform as a service|Professional / Enterprise|Advanced|4|HS-0136|Configure Zapier workflows
Integrations|Middleware/integration platform as a service|Review Subscription|Advanced|4|HS-0137|Connect Hightouch
Integrations|Middleware/integration platform as a service|Review Subscription|Advanced|2|HS-0138|Define sync logic
Integrations|Middleware/integration platform as a service|Review Subscription|Advanced|4|HS-0139|Set up error monitoring
Integrations|Middleware/integration platform as a service|Review Subscription|Advanced|4|HS-0140|Configure logging & retry logic
Integrations|Native integrations|Professional / Enterprise|Advanced|4|HS-0126|Connect Salesforce
Integrations|Native integrations|Review Subscription|Advanced|4|HS-0127|Connect Airtable
Integrations|Native integrations|Review Subscription|Advanced|4|HS-0128|Connect Shopify
Integrations|Native integrations|Review Subscription|Advanced|4|HS-0129|Connect QuickBooks
Integrations|Native integrations|Review Subscription|Advanced|5|HS-0130|Connect Microsoft Teams and troubleshoot
Integrations|Native integrations|Review Subscription|Advanced|4|HS-0131|Connect Slack
Integrations|Native integrations|Review Subscription|Advanced|4|HS-0132|Connect Zoom
Integrations|Native integrations|Review Subscription|Advanced|5|HS-0133|Connect Google Workspace/Outlook
Integrations|Native integrations|Review Subscription|Advanced|4|HS-0134|Connect other native integration apps
Migration|Asset migration|Review Subscription|Advanced|3|HS-0171|Migrate lists (up to 3, additional scoped separately)
Migration|Asset migration|Review Subscription|Advanced|3|HS-0173|Migrate forms (up to 3, additional scoped separately)
Migration|Asset migration|Review Subscription|Advanced|3|HS-0174|Migrate email templates (up to 3, additional scoped separately)
Migration|Asset migration|Review Subscription|Advanced|3|HS-0175|Migrate landing pages (up to 3, additional scoped separately)
Migration|Asset migration|Review Subscription|Advanced|3|HS-0176|Migrate content management system assets (up to 3, additional scoped separately)
Migration|Data migration|Review Subscription|Advanced|3|HS-0165|Clean source data
Migration|Data migration|Review Subscription|Advanced|1|HS-0166|Normalize formats
Migration|Data migration|Review Subscription|Advanced|3|HS-0167|Import contacts/companies
Migration|Data migration|Review Subscription|Advanced|3|HS-0168|Import deals/tickets
Migration|Data migration|Review Subscription|Advanced|3|HS-0169|Import notes & activities
Migration|Data migration|Review Subscription|Advanced|3|HS-0170|Validate associations
Migration|Import planning & quality assurance|Starter|Intermediate|2|HS-0227|Create import formatting requirements checklist
Migration|Import planning & quality assurance|Starter|Intermediate|3|HS-0228|Build import error review and remediation process
Migration|Import planning & quality assurance|Starter|Intermediate|2|HS-0229|Create sample import test batch before full migration
Migration|Import planning & quality assurance|Starter|Intermediate|2|HS-0230|Validate single-object versus multi-object import approach
Migration|Import planning & quality assurance|Starter|Intermediate|2|HS-0231|Document deduplication method for each import object
Migration|Import planning & quality assurance|Starter|Intermediate|2|HS-0232|Create rollback plan for failed migration batches
Migration|Pre-migration planning|Review Subscription|Advanced|3|HS-0153|Audit source CRM
Migration|Pre-migration planning|Review Subscription|Advanced|3|HS-0154|Identify objects & dependencies
Migration|Pre-migration planning|Review Subscription|Advanced|3|HS-0155|Export data structure
Migration|Pre-migration planning|Review Subscription|Advanced|3|HS-0156|Create migration mapping workbook
Migration|Pre-migration planning|Review Subscription|Advanced|3|HS-0157|Define duplicate handling strategy
Migration|Pre-migration planning|Review Subscription|Advanced|3|HS-0158|Define ownership transfer plan
Migration|Quality assurance & go-live|Review Subscription|Advanced|4|HS-0177|Record count reconciliation
Migration|Quality assurance & go-live|Review Subscription|Advanced|3|HS-0178|Field validation testing
Migration|Quality assurance & go-live|Review Subscription|Advanced|3|HS-0180|Integration re-validation
Migration|Quality assurance & go-live|Review Subscription|Advanced|4|HS-0182|Final go-live checklist
Migration|Schema migration|Review Subscription|Advanced|3|HS-0159|Recreate properties
Migration|Schema migration|Review Subscription|Advanced|2|HS-0160|Recreate pipelines
Migration|Schema migration|Review Subscription|Advanced|3|HS-0161|Recreate lifecycle stages
Migration|Schema migration|Enterprise|Advanced|3|HS-0162|Rebuild custom objects
Migration|Schema migration|Review Subscription|Advanced|3|HS-0164|Rebuild automation logic
Reporting|Executive reporting & business intelligence|Starter|Intermediate|1|HS-0248|Assess need for Snowflake Data Share or external warehouse reporting
Reporting|Executive reporting & business intelligence|Starter|Intermediate|1|HS-0249|Define executive KPI dictionary
Reporting|Executive reporting & business intelligence|Starter|Intermediate|1|HS-0250|Document report filters and exclusion rules
Reporting|Executive reporting & business intelligence|Starter|Intermediate|1|HS-0251|Create dashboard quality assurance checklist for source data and filters
Training|Adoption & enablement|Starter|Intermediate|2|HS-0252|Train users on sales email tracking versus logging behavior
Training|Adoption & enablement|Starter|Intermediate|3|HS-0253|Define one-to-one email logging policy
Training|Adoption & enablement|Starter|Intermediate|3|HS-0254|Create adoption dashboard for user activity and tool usage (up to 3, additional scoped separately)
Training|Adoption & enablement|Starter|Intermediate|3|HS-0255|Create onboarding checklist for project management
Content Hub|AI & content remix|Starter / Professional / Enterprise|Basic|2|HS-0083|Basic AI (Breeze) for content generation
Content Hub|AI & content remix|Starter / Professional / Enterprise|Basic|2|HS-0084|Repurpose content with content remix
Content Hub|Blog|Starter / Professional / Enterprise|Basic|2|HS-0081|Customize blog settings and authors
Content Hub|Blog|Starter / Professional / Enterprise|Basic|2|HS-0082|Blog subscription notifications
Content Hub|Content analytics|Starter / Professional / Enterprise|Basic|2|HS-0086|Analyze traffic with HubSpot analytics or Google Analytics
Content Hub|Domains|Starter / Professional / Enterprise|Intermediate|2|HS-0080|Connect domain and subdomains
Content Hub|Domains|Starter+|Intermediate|2|HS-0199|Branded domain setup for content management system pages
Content Hub|Files & media|Starter / Professional / Enterprise|Basic|2|HS-0079|Upload and manage images/videos
Content Hub|Optimization & testing|Professional / Enterprise|Basic|2|HS-0085|Use smart content and A/B testing
Content Hub|SEO & AEO|Starter / Professional / Enterprise|Basic|2|HS-0087|Optimize content with HubSpot SEO and AEO recommendations
Content Hub|SEO & AEO|Starter / Professional / Enterprise|Basic|2|HS-0088|Set up topic clusters
Content Hub|SEO & AEO|Starter+|Basic|2|HS-0205|Basic SEO and AEO recommendations
Content Hub|Themes & templates|Starter / Professional / Enterprise|Basic|2|HS-0076|Choose a theme or build templates (up to 3, additional scoped separately)
Content Hub|Themes & templates|Starter / Professional / Enterprise|Basic|2|HS-0077|Customize theme settings and page layouts
Content Hub|Website & landing pages|Starter / Professional / Enterprise|Basic|4|HS-0078|Website pages, landing pages, knowledge base articles or blog posts (up to 3, additional scoped separately)
Revenue Hub|Commerce setup|Starter / Professional / Enterprise|Intermediate|3|HS-0089|Enable commerce tools (quotes, invoices, payments)
Revenue Hub|Commerce setup|Starter / Professional / Enterprise|Intermediate|3|HS-0090|Configure Stripe/HubSpot payments
Revenue Hub|Commerce setup|Starter / Professional / Enterprise|Basic|2|HS-0091|Set up payment methods (Automated Clearing House bank transfer, card)
Revenue Hub|Products & pricing|Starter / Professional / Enterprise|Basic|2|HS-0092|Create product library (up to 25 products, additional scoped separately)
Revenue Hub|Products & pricing|Starter / Professional / Enterprise|Basic|2|HS-0093|Configure recurring billing
Revenue Hub|Products & pricing|Starter / Professional / Enterprise|Basic|2|HS-0094|Manage multi-currency pricing
Revenue Hub|Quotes (configure, price, quote)|Professional / Enterprise|Intermediate|3|HS-0096|Configure approval workflows
Revenue Hub|Quotes (configure, price, quote)|Professional / Enterprise|Basic|3|HS-0095|Customize quote templates (up to 3, additional scoped separately)
Revenue Hub|Quotes (configure, price, quote)|Starter / Professional / Enterprise|Intermediate|3|HS-0098|Connect quotes to deal stages
Revenue Hub|Subscriptions & billing|Starter / Professional / Enterprise|Basic|2|HS-0099|Configure subscription objects
Revenue Hub|Subscriptions & billing|Professional / Enterprise|Intermediate|3|HS-0100|Automate renewal workflows (up to 3, additional scoped separately)
Revenue Hub|Subscriptions & billing|Starter / Professional / Enterprise|Basic|2|HS-0101|Revenue recognition tracking
Revenue Hub|Subscriptions & billing|Starter / Professional / Enterprise|Intermediate|3|HS-0102|Billing reporting dashboards (up to 3, additional scoped separately)
Data Hub|Advanced data modeling|Enterprise|Advanced|4|HS-0121|Configure custom objects
Data Hub|Advanced data modeling|Review Subscription|Advanced|4|HS-0124|Define object relationship architecture
Data Hub|Advanced data modeling|Review Subscription|Advanced|4|HS-0123|Set up parent/child company hierarchy
Data Hub|Advanced data modeling|Enterprise|Advanced|4|HS-0125|Build multi-object reporting datasets
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0219|Define required properties by lifecycle stage and pipeline stage
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0220|Create property naming conventions and property group structure
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0221|Document default properties that should not be edited or overwritten
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0222|Create unique ID strategy for imports and integrations
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0223|Define association strategy for multi-object imports
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0224|Create lifecycle stage governance and rollback rules
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0225|Define record ownership assignment and reassignment rules
Data Hub|CRM architecture & governance|Starter|Intermediate|3|HS-0226|Define archived/stale record policy by object
Data Hub|Data governance|Review Subscription|Advanced|4|HS-0103|Define data standards & naming conventions
Data Hub|Data governance|Review Subscription|Advanced|4|HS-0104|Create data validation rules
Data Hub|Data governance|Review Subscription|Advanced|4|HS-0105|Set required property logic
Data Hub|Data governance|Review Subscription|Advanced|4|HS-0106|Configure duplicate management rules
Data Hub|Data governance|Review Subscription|Advanced|4|HS-0107|Audit unused properties
Data Hub|Data governance|Review Subscription|Advanced|4|HS-0108|Manage lifecycle stage enforcement
Data Hub|Data quality automation|Professional / Enterprise|Advanced|4|HS-0115|Create enrichment workflows
Data Hub|Data quality automation|Professional / Enterprise|Advanced|4|HS-0119|Deduplication workflows
Data Hub|Data quality automation|Review Subscription|Advanced|4|HS-0116|Standardize country/state formats
Data Hub|Data quality automation|Review Subscription|Advanced|4|HS-0117|Auto-format phone numbers
Data Hub|Data quality automation|Review Subscription|Advanced|4|HS-0118|Automate owner assignment rules
Data Hub|Data quality automation|Review Subscription|Advanced|4|HS-0120|Archive stale records
Data Hub|Data sync & data sets|Review Subscription|Advanced|4|HS-0109|Connect external data sources
Data Hub|Data sync & data sets|Review Subscription|Advanced|4|HS-0110|Configure data sync mappings
Data Hub|Data sync & data sets|Review Subscription|Advanced|4|HS-0111|Normalize field mappings
Data Hub|Data sync & data sets|Review Subscription|Advanced|4|HS-0112|Manage bi-directional sync rules
Data Hub|Data sync & data sets|Review Subscription|Advanced|4|HS-0113|Create calculated properties
Data Hub|Data sync & data sets|Review Subscription|Advanced|4|HS-0114|Build rollup properties
Marketing Hub|Ads|Starter+|Basic|2|HS-0031|Connect Google, Facebook, LinkedIn ad accounts
Marketing Hub|Ads|Starter+|Intermediate|3|HS-0032|Create audiences and ad campaigns
Marketing Hub|Ads|Starter+|Basic|2|HS-0204|Optimize ad management in HubSpot
Marketing Hub|Campaigns & attribution|Starter+|Intermediate|3|HS-0044|Basic campaigns
Marketing Hub|Campaigns & attribution|Starter|Intermediate|3|HS-0233|Enable and validate ad auto-tracking settings
Marketing Hub|Campaigns & attribution|Starter|Intermediate|3|HS-0234|Define UTM governance for paid and organic campaigns
Marketing Hub|Campaigns & attribution|Starter|Intermediate|3|HS-0235|Validate LinkedIn auto-tracking behavior
Marketing Hub|Campaigns & attribution|Starter|Intermediate|3|HS-0236|Associate campaigns with HubSpot assets and external pages
Marketing Hub|Campaigns & attribution|Starter|Intermediate|3|HS-0237|Define campaign hierarchy and naming conventions
Marketing Hub|Campaigns & attribution|Starter|Intermediate|3|HS-0238|Create ad tracking troubleshooting checklist
Marketing Hub|Email deliverability|Starter|Intermediate|1|HS-0213|Connect your marketing email sending domain in HubSpot
Marketing Hub|Email deliverability|Starter|Intermediate|3|HS-0214|Add and validate DKIM, SPF and DMARC records with your domain host
Marketing Hub|Email deliverability|Starter|Intermediate|3|HS-0215|Document sender address and From-name governance
Marketing Hub|Email deliverability|Starter|Intermediate|3|HS-0216|Review BIMI readiness for verified brand logo in email
Marketing Hub|Email deliverability|Starter|Intermediate|3|HS-0217|Create email deliverability baseline and monitoring process
Marketing Hub|Email deliverability|Starter|Intermediate|3|HS-0218|Define unsubscribe and subscription type governance
Marketing Hub|Email marketing|Starter+|Intermediate|1|HS-0041|Set up email subscription types
Marketing Hub|Email marketing|Starter+|Intermediate|1|HS-0042|Create custom marketing email templates (up to 3, additional scoped separately)
Marketing Hub|Forms & conversion|Starter+|Intermediate|1|HS-0033|Create and customize forms (up to 3, additional scoped separately)
Marketing Hub|Forms & conversion|Starter+|Intermediate|1|HS-0034|Embed forms on HubSpot or external sites (up to 3, additional scoped separately)
Marketing Hub|Forms & conversion|Starter|Intermediate|2|HS-0239|Plan multi-step form usage and conversion strategy
Marketing Hub|Forms & conversion|Starter|Intermediate|2|HS-0240|Define hidden field and source capture strategy for forms
Marketing Hub|Forms & conversion|Starter|Intermediate|2|HS-0241|Quality-check embedded forms on external pages (up to 3, additional scoped separately)
Marketing Hub|Personalization|Starter+|Basic|2|HS-0203|Basic personalization tokens
Marketing Hub|Social media|Starter+|Basic|2|HS-0038|Connect social media accounts (Facebook, Instagram, LinkedIn, YouTube, TikTok, X, Reddit)
Marketing Hub|Social media|Starter+|Basic|1|HS-0040|Monitor social inbox streams
Sales Hub|Calling|Starter+|Basic|3|HS-0056|Enable HubSpot calling or third-party calling
Sales Hub|Calling|Starter+|Basic|2|HS-0057|Record and review calls
Sales Hub|Calling|Professional / Enterprise|Basic|3|HS-0058|Create call playbooks (up to 3, additional scoped separately)
Sales Hub|Deal pipeline|Starter+|Intermediate|3|HS-0045|Customize deal pipelines and stages (up to 3, additional scoped separately)
Sales Hub|Deal pipeline|Starter+|Intermediate|3|HS-0046|Set up pipeline automation (up to 3, additional scoped separately)
Sales Hub|Email & calendar|Starter+|Intermediate|1|HS-0187|Connect Gmail, Outlook, or other inboxes for email and calendar tracking
Sales Hub|Email & calendar|Starter+|Intermediate|1|HS-0188|Email health reporting
Sales Hub|Meetings|Starter+|Basic|2|HS-0053|Create and share scheduling pages
Sales Hub|Meetings|Starter+|Basic|2|HS-0055|Log meetings from records
Sales Hub|Sales enablement|Starter+|Basic|1|HS-0048|Install the HubSpot Sales extension in your email client
Sales Hub|Sales enablement|Starter+|Intermediate|2|HS-0049|Build email templates and snippets (up to 3, additional scoped separately)
Sales Hub|Sales workspace|Starter+|Basic|2|HS-0059|Customize notifications for lead revisit alerts
Sales Hub|Sales workspace|Starter+|Basic|1|HS-0060|Basic sales workspace
Sales Hub|Sequences|Professional / Enterprise|Intermediate|3|HS-0050|Create and manage sequences, including automated follow-ups (manual or agent) (up to 3, additional scoped separately)
Sales Hub|Sequences|Professional / Enterprise|Intermediate|3|HS-0051|Enroll contacts in sequences
Service Hub|Chatflows|Starter+|Basic|2|HS-0066|Create live chat and bot flows for support (up to 3, additional scoped separately)
Service Hub|Conversations|Starter+|Basic|2|HS-0196|Basic chatbot and live chat (up to 3, additional scoped separately)
Service Hub|Customer feedback|Professional / Enterprise|Intermediate|3|HS-0073|Create and send customer satisfaction or Net Promoter Score surveys (up to 3, additional scoped separately)
Service Hub|Customer feedback|Professional / Enterprise|Intermediate|3|HS-0074|Build custom surveys (up to 3, additional scoped separately)
Service Hub|Inbox & help desk|Starter+|Basic|2|HS-0064|Set up conversations inbox and help desk
Service Hub|Inbox & help desk|Starter+|Intermediate|3|HS-0065|Connect support channels (email, forms, chat, WhatsApp, Messenger)
Service Hub|Inbox & help desk|Starter+|Intermediate|3|HS-0070|Track conversations and ticket resolution
Service Hub|Knowledge base|Professional / Enterprise|Intermediate|3|HS-0071|Basic knowledge base configuration
Service Hub|Knowledge base|Professional / Enterprise|Intermediate|3|HS-0072|Customize knowledge base branding and language
Service Hub|Ticketing|Professional / Enterprise|Intermediate|3|HS-0068|Automate ticket workflows (up to 3, additional scoped separately)
Service Hub|Ticketing|Starter+|Intermediate|3|HS-0067|Edit ticket pipelines and statuses (up to 3, additional scoped separately)
Service Hub|Ticketing|Starter+|Intermediate|5|HS-0069|Build system to assign/reassign tickets across teams
Service Hub|Ticketing|Starter+|Intermediate|3|HS-0075|Set up dashboards to track support ticket metrics (up to 3, additional scoped separately)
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
