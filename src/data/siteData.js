export const SITE_URL = "https://rubiumai.com";
export const CONTACT_EMAIL = "hello.rubiumai@gmail.com";
export const WHATSAPP_URL = "https://wa.me/919319438417";

export const SERVICES = [
  {
    id: 0,
    slug: "ai-engineering",
    title: "AI engineering",
    photo: "/photos/0.webp",
    photoAlt: "Illustrative workspace for AI engineering document search and evaluation",
    film: "/films/0.mp4",
    poster: "/films/0.jpg",
    shortDescription:
      "Build a search assistant that cites internal documents. Evaluate it against questions your staff actually ask.",
    scope: {
      title: "A policy assistant for staff",
      story:
        "A new hire asks which expenses need approval. The assistant searches only the documents they can access, links to the relevant paragraph and flags conflicting policies for review.",
      output:
        "Document connectors, access checks and a test set of real staff questions.",
    },
    pilot: {
      question: "Which answer can you trust?",
      steps: [
        "Collect staff questions with approved answers and the exact source passages. Include an outdated policy and one question the documents cannot answer.",
        "Ask the assistant the same question as two people with different permissions. Check that neither can retrieve a restricted passage through a citation.",
        "Review citation accuracy and how often the system gives an answer when it should ask for help.",
      ],
    },
  },
  {
    id: 1,
    slug: "ai-agents",
    title: "AI agents",
    photo: "/photos/1.webp",
    photoAlt: "Illustrative workspace for AI agents reviewing support requests",
    film: "/films/1.mp4",
    poster: "/films/1.jpg",
    lab: { hash: "agent", label: "Try ticket routing" },
    shortDescription:
      "Connect knowledge, ticketing and customer records. Let a teammate approve actions before a reply goes out.",
    scope: {
      title: "A second pair of eyes for support",
      story:
        "A customer asks for a refund. The agent finds the order, checks the returns policy and drafts a response. A billing specialist reviews the evidence before any refund is issued.",
      output:
        "A review queue, an action history and rules for handing exceptions to a person.",
    },
    pilot: {
      question: "Which actions need approval?",
      steps: [
        "Start with three ticket types. Give the agent read access to order status, a knowledge base and a list of teams that can take over.",
        "Send a duplicate charge, a missing parcel and an ambiguous request. The agent should distinguish a billing issue from a shipping delay, show its sources and ask for missing details.",
        "Compare the drafts with human replies. Track incorrect routing, edits before approval and time to first review.",
      ],
    },
  },
  {
    id: 2,
    slug: "automation",
    title: "Automation",
    photo: "/photos/2.webp",
    photoAlt: "Illustrative workspace showing automated request approval workflows",
    film: "/films/2.mp4",
    poster: "/films/2.jpg",
    shortDescription:
      "When a request arrives, check required fields, assign an owner and send reminders until it is resolved.",
    scope: {
      title: "An approval trail for purchasing",
      story:
        "A purchase request without a quote goes back to its owner. Once complete, it reaches the right approver based on the amount. Finance can see which step is holding up the order.",
      output:
        "Validation rules, reminders, escalation paths and a searchable activity log.",
    },
    pilot: {
      question: "What happens when approval stalls?",
      steps: [
        "Take one purchase request from submission to payment. List the required fields, spending limits and backup approvers.",
        "Submit the same request twice and put the approver on leave. Check that only one request reaches the delegate and the original owner can see why.",
        "Measure time spent waiting at each stage and count requests that still need manual follow-up.",
      ],
    },
  },
  {
    id: 3,
    slug: "web-development",
    title: "Web development",
    photo: "/photos/3.webp",
    photoAlt: "Illustrative workspace for fast public websites and booking portals",
    film: "/films/3.mp4",
    poster: "/films/3.jpg",
    lab: { hash: "app", label: "Try booking" },
    shortDescription:
      "Build fast public websites, booking portals and authenticated applications with accessible interfaces.",
    scope: {
      title: "A booking portal that handles busy days",
      story:
        "Two visitors pick the same time slot. The server confirms the first booking and offers nearby times to the other visitor without clearing their form.",
      output:
        "Responsive pages, a scheduling API and tests for simultaneous requests.",
    },
    pilot: {
      question: "Can a visitor finish on a slow connection?",
      steps: [
        "Choose a high-value journey, such as reserving a consultation. Identify the fields you really need and which details can wait.",
        "Interrupt the connection after the visitor submits. On retry, check for an existing reservation before creating a new one.",
        "Check completion on small screens, keyboard access, loading time and recovery after an interrupted submission.",
      ],
    },
  },
  {
    id: 4,
    slug: "mobile-apps",
    title: "Mobile applications",
    photo: "/photos/4.webp",
    photoAlt: "Illustrative workspace showing iOS and Android field and customer apps",
    film: "/films/4.mp4",
    poster: "/films/4.jpg",
    shortDescription:
      "Give customers a way to book, receive reminders and manage their account across iOS and Android.",
    scope: {
      title: "Field notes that work offline",
      story:
        "A technician records a site visit in a basement with no signal. The app saves the report locally, then uploads photos when coverage returns and shows what still needs attention.",
      output:
        "Offline storage, a sync queue and clear retry states on iOS and Android.",
    },
    pilot: {
      question: "Can field staff finish a visit offline?",
      steps: [
        "Map the photos, notes and signatures needed for a visit. Decide which information can stay on the device and for how long.",
        "Go offline, edit the report, then sign in on another device. Reconnect and resolve competing edits without silently overwriting notes.",
        "Count unsynced records, failed uploads and the time between reconnecting and seeing a complete report.",
      ],
    },
  },
  {
    id: 5,
    slug: "saas-development",
    title: "SaaS development",
    photo: "/photos/5.webp",
    photoAlt: "Illustrative workspace for multi-tenant SaaS workspaces and billing",
    film: "/films/5.mp4",
    poster: "/films/5.jpg",
    shortDescription:
      "Plan tenant access, onboarding, billing and usage reporting for a subscription product.",
    scope: {
      title: "A workspace for each customer",
      story:
        "An administrator invites colleagues, assigns roles and changes plans. Each account sees its own records and can review usage before the next invoice.",
      output:
        "Tenant isolation tests, an onboarding flow and billing event reconciliation.",
    },
    pilot: {
      question: "Who can change a subscription?",
      steps: [
        "Define what an owner, member and billing administrator can view. Choose one upgrade path and one downgrade path.",
        "Replay a payment notification and invite a member from a second workspace. Verify that billing changes apply once and private records stay separate.",
        "Review activation time, billing discrepancies and permission checks for each role.",
      ],
    },
  },
  {
    id: 6,
    slug: "ui-ux-design",
    title: "UI / UX design",
    photo: "/photos/6.webp",
    photoAlt: "Illustrative workspace for UI and UX prototyping and usability testing",
    film: "/films/6.mp4",
    poster: "/films/6.jpg",
    shortDescription:
      "Map a task, prototype the important screens and test the flow before development starts.",
    scope: {
      title: "A simpler application form",
      story:
        "Watch a first-time applicant work through the form. Identify confusing labels, group related questions and test whether the applicant can fix a mistake without starting over.",
      output:
        "A clickable prototype, usability findings and reusable interface components.",
    },
    pilot: {
      question: "Where do applicants lose their place?",
      steps: [
        "Ask new users to complete a form without coaching. Record the first point where they pause, backtrack or need clarification.",
        "Prototype a shorter path with clearer labels. Ask another group to correct an error and resume an unfinished application.",
        "Compare task completion, repeated errors and requests for help. Use the observations to prioritise the next design change.",
      ],
    },
  },
  {
    id: 7,
    slug: "enterprise-software",
    title: "Enterprise software",
    photo: "/photos/7.webp",
    photoAlt: "Illustrative workspace for unified sales and operations enterprise software",
    film: "/films/7.mp4",
    poster: "/films/7.jpg",
    shortDescription:
      "Unify sales and operations with a custom CRM or ERP, permissions and audit trails.",
    scope: {
      title: "A handover from sales to operations",
      story:
        "Once sales confirms an order, operations sees the agreed quantities and delivery window. If a customer changes the order, both teams can trace who approved the revision.",
      output:
        "A shared order model, role permissions and a staged migration plan.",
    },
    pilot: {
      question: "Can operations trace an order change?",
      steps: [
        "Choose one order type. Map the identifiers used by sales, inventory and dispatch, then agree which system owns each field.",
        "Change a confirmed quantity after packing begins. Check that dispatch sees the revision and finance can trace the approval.",
        "Reconcile totals across systems and review mismatches before moving the next batch of records.",
      ],
    },
  },
  {
    id: 8,
    slug: "cloud-solutions",
    title: "Cloud solutions",
    photo: "/photos/8.webp",
    photoAlt: "Illustrative workspace for cloud capacity planning and recovery drills",
    film: "/films/8.mp4",
    poster: "/films/8.jpg",
    lab: { hash: "cloud", label: "Test capacity" },
    shortDescription:
      "Plan capacity, network boundaries, backups and recovery around the needs of each workload.",
    scope: {
      title: "A recovery plan for a critical service",
      story:
        "Start with how much downtime the team can tolerate. Restore a backup in an isolated environment and measure how long it takes to serve requests again.",
      output:
        "Infrastructure definitions, backup schedules and a tested recovery checklist.",
    },
    pilot: {
      question: "How quickly can service resume?",
      steps: [
        "Identify the critical workload, dependencies and tolerable data loss. Choose a recovery point and agree who can start a restore.",
        "Restore into a separate network. Check record counts, reconnect a test client and run a complete transaction before reopening access.",
        "Compare actual recovery time with the agreed target and record every step that needed manual intervention.",
      ],
    },
  },
  {
    id: 9,
    slug: "devops",
    title: "DevOps",
    photo: "/photos/9.webp",
    photoAlt: "Illustrative workspace for staged software releases and error monitoring",
    film: "/films/9.mp4",
    poster: "/films/9.jpg",
    shortDescription:
      "Automate test runs and staged releases. Track errors and roll back a release when checks fail.",
    scope: {
      title: "A controlled software release",
      story:
        "Release a change to a small group first. Compare error rates with the previous version and pause the rollout if customers begin to see failed requests.",
      output:
        "A deployment pipeline, monitoring rules and a documented rollback procedure.",
    },
    pilot: {
      question: "When should a release stop?",
      steps: [
        "Choose one customer action and establish its usual error rate. Agree on a rollback threshold and who can approve the next stage.",
        "Introduce a controlled failure in staging. Confirm that alerts reach the right person and the previous release can serve traffic again.",
        "Record detection time, rollback time and whether any transactions need reconciliation.",
      ],
    },
  },
  {
    id: 10,
    slug: "data-engineering",
    title: "Data engineering",
    photo: "/photos/10.webp",
    photoAlt: "Illustrative workspace for data reconciliation and revenue reporting pipelines",
    film: "/films/10.mp4",
    poster: "/films/10.jpg",
    shortDescription:
      "Bring operational data into a reporting pipeline, validate incoming records and expose useful dashboards.",
    scope: {
      title: "A daily view of revenue",
      story:
        "Orders, refunds and settlements arrive at different times. Match them by transaction, isolate unmatched records and mark the report with the last successful refresh.",
      output:
        "Source mappings, data quality checks and a dashboard with agreed metric definitions.",
    },
    pilot: {
      question: "Why do two reports disagree?",
      steps: [
        "Select a business day and define how to treat refunds, late settlements and transactions that cross midnight.",
        "Replay one day of source files with a duplicate transaction and a late refund. Check that the pipeline catches both without double counting.",
        "Reconcile the total against the source ledger and inspect the age and value of outstanding differences.",
      ],
    },
  },
];

export const HOME_SERVICE_IDS = [1, 3, 4, 7, 8];

export const SECTORS = [
  {
    id: 0,
    slug: "fintech",
    title: "FinTech & banking",
    exampleTitle: "Document review",
    summary:
      "Extract fields from application documents, flag differences and send exceptions to a reviewer.",
    fieldNote:
      "If the name on a statement differs from the application, show both values beside the source pages. A reviewer records the reason for accepting or returning the file.",
    filmId: 11,
    film: "/films/11.mp4",
    poster: "/films/11.jpg",
  },
  {
    id: 1,
    slug: "healthcare",
    title: "Healthcare",
    exampleTitle: "Appointment desk",
    summary:
      "Show available visits, confirm the selected time and remind patients before an appointment.",
    fieldNote:
      "When a patient cancels, release the slot and remove pending reminders. Reception can offer the opening to the next person on the waiting list.",
    filmId: 12,
    film: "/films/12.mp4",
    poster: "/films/12.jpg",
  },
  {
    id: 2,
    slug: "ecommerce",
    title: "E-commerce & retail",
    exampleTitle: "Returns portal",
    summary:
      "Look up an order, check eligibility and let customers follow their return.",
    fieldNote:
      "When a parcel reaches the warehouse, a scan updates the customer timeline. Damaged items go to a separate review queue with photos and notes.",
    filmId: 13,
    film: "/films/13.mp4",
    poster: "/films/13.jpg",
  },
  {
    id: 3,
    slug: "education",
    title: "Education & EdTech",
    exampleTitle: "Admissions assistant",
    summary:
      "Answer questions from approved course material and route applications to counsellors.",
    fieldNote:
      "If a student asks about a deadline that varies by programme, show the matching prospectus entry and pass unanswered questions to the admissions team.",
    filmId: 14,
    film: "/films/14.mp4",
    poster: "/films/14.jpg",
  },
  {
    id: 4,
    slug: "manufacturing",
    title: "Manufacturing",
    exampleTitle: "Production planning",
    summary:
      "Compare available materials with upcoming jobs and highlight missing parts before a shift.",
    fieldNote:
      "If a delivery slips, show the planner which jobs depend on that part and which orders can still run on the same line.",
    filmId: 15,
    film: "/films/15.mp4",
    poster: "/films/15.jpg",
  },
  {
    id: 5,
    slug: "logistics",
    title: "Logistics & supply chain",
    exampleTitle: "Shipment tracking",
    summary:
      "Combine carrier updates into a timeline and alert the support team about delays.",
    fieldNote:
      "If two carrier updates arrive out of sequence, keep the latest confirmed location visible and preserve both events for investigation.",
    filmId: 16,
    film: "/films/16.mp4",
    poster: "/films/16.jpg",
  },
  {
    id: 6,
    slug: "real-estate",
    title: "Real estate",
    exampleTitle: "Property visits",
    summary:
      "Match enquiries to available properties and coordinate site visits with agents.",
    fieldNote:
      "When an agent changes a visit time, update the shared calendar and send the buyer a revised confirmation with the property address.",
    filmId: 17,
    film: "/films/17.mp4",
    poster: "/films/17.jpg",
  },
  {
    id: 7,
    slug: "government",
    title: "Government & public sector",
    exampleTitle: "Citizen services",
    summary:
      "Collect requests, route them to the right department and provide a tracking reference.",
    fieldNote:
      "Residents can check progress with a reference number. Staff see the current owner, outstanding documents and the next review date.",
    filmId: 18,
    film: "/films/18.mp4",
    poster: "/films/18.jpg",
  },
  {
    id: 8,
    slug: "startups",
    title: "Startups & SMEs",
    exampleTitle: "First product launch",
    summary:
      "Test a core user journey, launch a focused product and learn where customers need help.",
    fieldNote:
      "Track where a new user stops during setup. Interview people who paused at that step and test a shorter version before expanding the feature set.",
    filmId: 19,
    film: "/films/19.mp4",
    poster: "/films/19.jpg",
  },
];

export const WORKS = [
  {
    id: 0,
    slug: "automation",
    title: "Intelligent business automation",
    shortTitle: "Business automation",
    summary:
      "Connect incoming requests to the right person, track approvals and draft replies.",
    projectNote:
      "For a duplicate charge, the billing team sees the original message alongside the payment reference. The reviewer can edit the proposed response or ask for missing details.",
    image: "/films/project0.png",
    filmId: 20,
    film: "/films/20.mp4",
    poster: "/films/project0.png",
    link: "/labs#agent",
    linkLabel: "Try support routing",
  },
  {
    id: 1,
    slug: "enterprise",
    title: "Enterprise platform",
    shortTitle: "Enterprise platform",
    summary:
      "Keep appointments and customer records in sync across devices and teams.",
    projectNote:
      "If a customer reschedules on mobile, the desk calendar releases the old slot and replaces the reminder. Staff can trace both changes in the booking history.",
    image: "/films/project1.png",
    filmId: 21,
    film: "/films/21.mp4",
    poster: "/films/project1.png",
    link: "/labs#app",
    linkLabel: "Try booking prototype",
  },
  {
    id: 2,
    slug: "ecommerce",
    title: "Digital commerce",
    shortTitle: "Digital commerce",
    summary:
      "Connect product discovery, checkout and order tracking across web and mobile.",
    projectNote:
      "When stock changes during checkout, the basket highlights the affected item and keeps the remaining selections intact. Customers can adjust quantities before paying.",
    image: "/films/project2.png",
    filmId: 22,
    film: "/films/22.mp4",
    poster: "/films/project2.png",
    link: "/contact?industry=2",
    linkLabel: "Discuss a commerce project",
  },
  {
    id: 3,
    slug: "data",
    title: "Data & analytics",
    shortTitle: "Data & analytics",
    summary:
      "Bring operational metrics into one view so teams can plan for changes in demand.",
    projectNote:
      "A weekday spike may come from one region or a single customer. Filter the trend by location and account, then compare peak demand with available capacity.",
    image: "/films/project3.png",
    filmId: 23,
    film: "/films/23.mp4",
    poster: "/films/project3.png",
    link: "/labs#cloud",
    linkLabel: "Try capacity simulator",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Walk through the current workflow with users and agree on the problem worth solving.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "Choose the first release scope, success measures and system architecture.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Test a clickable prototype before investing in a full build.",
  },
  {
    number: "04",
    title: "Engineering",
    description:
      "Deliver in small increments with automated tests and integration reviews.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Verify performance, migrate data and prepare a rollback plan.",
  },
  {
    number: "06",
    title: "Scale",
    description:
      "Use monitoring and customer feedback to guide the next release.",
  },
];

export const PEOPLE = [
  {
    name: "Rohit Jain",
    role: "Chairman & Founder",
    image: "/team/rohit-jain.png",
    linkedin: "https://www.linkedin.com/in/rohit-jain-8396b5b0/",
  },
  {
    name: "Kamini Jain",
    role: "Co-Founder & CMO",
    image: "/team/kamini-jain.jpg",
    linkedin: "https://www.linkedin.com/in/kamini-jain-092b73161/",
  },
  {
    name: "Abhay Jha",
    role: "CTO & Co-Founder",
    image: "/team/abhay-jha.jpg",
    linkedin: "https://www.linkedin.com/in/abhay-jha-144b41346/",
  },
  {
    name: "Tanisha Mittal",
    role: "Full Stack Engineer",
    linkedin: "https://www.linkedin.com/in/tanisha-mittal-7311b231b/",
  },
  {
    name: "Abhishek Sikarwar",
    role: "Full Stack Engineer",
    linkedin: "https://www.linkedin.com/in/abhishek-sikarwar-a13a122a5/",
  },
  {
    name: "Vansh Sharma",
    role: "Backend Engineer",
    linkedin: "https://www.linkedin.com/in/vansh-sharma-571466382/",
  },
  {
    name: "Gaurav Krishna Kumar",
    role: "Digital Marketing & Growth",
    linkedin: "https://www.linkedin.com/in/gaurav-kumar-7471993b3/",
  },
];

export const TECHNOLOGY_PILLARS = [
  {
    title: "Interfaces",
    description:
      "Responsive web and mobile experiences, component libraries and accessible interactions.",
  },
  {
    title: "Backend & data",
    description:
      "APIs, databases and event pipelines that connect your product to business operations.",
  },
  {
    title: "AI & infrastructure",
    description:
      "Model evaluation, retrieval, cloud environments, release automation and monitoring.",
  },
];

export const FAQS = [
  {
    question: "How long does a typical AI project take?",
    answer:
      "A focused AI agent might take 4–6 weeks. A larger platform with several integrations could take 4–6 months. A discovery call helps narrow the estimate based on your data, review process and launch requirements.",
  },
  {
    question: "Can we start without existing AI infrastructure?",
    answer:
      "Yes. Bring one task your team repeats and a few sample requests. We can map the steps, choose a model and test a small prototype before you commit to infrastructure.",
  },
  {
    question: "How is our data handled during development?",
    answer:
      "Start with anonymised examples. Before connecting live systems, agree on who can access each data source, where it will be processed and when test records will be deleted.",
  },
  {
    question: "What does Rubium AI bring to a software project?",
    answer:
      "Rubium combines AI engineering, product design and software development. For a support agent, that means building the ticket integration and the review screen alongside the model that drafts each reply.",
  },
  {
    question: "Can you integrate with our existing ERP and CRM?",
    answer:
      "Yes, where your systems support the required access. We first check available APIs, map shared fields and test one workflow, such as turning an approved CRM quote into an ERP order.",
  },
  {
    question: "What support is available after launch?",
    answer:
      "Support can include monitoring, bug fixes, model checks and feature updates. Agree on coverage hours, response times and who handles urgent issues before release.",
  },
];

export const PEXELS_CLIP_IDS = [
  3255275, 4974887, 4974884, 4974888, 3255274, 3129671, 3130284, 3254066,
  853919, 3191576, 3195394, 3195396, 3209298, 3254065, 3255273, 3255270,
  3255268, 3255272, 3254071, 854225, 3191575, 3195393, 854671, 3254068,
  853889, 3255269, 3254070, 3254067, 856356,
];
