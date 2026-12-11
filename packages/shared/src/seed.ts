import type { ProductInput, Settings } from "./index";

/** Seed + offline fallback for the web app. Facts follow CLAUDE.md section 1 exactly. */
export const seedSettings: Settings = {
  name: "Apricity Digital",
  address: "206, Gulab Bagh Colony, Indore, 452010 MP",
  phone: "+91 9111 8999 09",
  email: "info@apricitydigital.in",
  parentCompany: "Human Matrix Securite",
  founder: { name: "Capt. Sunpreet Singh", title: "Founder and CEO" },
  // Old-site stats, kept as given; the Director must confirm them.
  stats: [
    { value: "11+", label: "Cities", verified: false },
    { value: "40+", label: "Communities", verified: false },
    { value: "200+", label: "Team Members", verified: false },
  ],
  tagline: "Redefining Cities with AI-Driven Innovation.",
  brandLine: "Smarter Solutions",
};

const noContent = { headline: "", problem: "", outcome: "", steps: [], faq: [], notes: "" };

export const seedProducts: ProductInput[] = [
  {
    slug: "matrix-track-2",
    name: "Matrix Track 2.0",
    // Card wording uses the buyer's terms and the Pragati 50 ask from the MT 2.0 demo script. CONFIRM with the team.
    tagline: "Digital monitoring for Nagar Nigams: a cleanliness score for every ward, with photo proof, the way Pragati 50 asks",
    summary:
      "For Municipal Commissioners and ULB heads. Staff attendance, sanitation checks, garbage collection, processing plants and city surveys come together on one Commissioner dashboard, live on your city's own data within days.",
    audience: [
      "Municipal commissioners (Nagar Nigam / ULBs)",
      "Enterprise heads",
      "Field supervisors and sector in-charges",
    ],
    modules: [
      { title: "Staff attendance", description: "Matrix Track: facial attendance for the field workforce." },
      { title: "Cleanliness checks", description: "Swachh Parvv: civic sanitation audit with geo-tagged photos and hygiene scoring." },
      { title: "Garbage collection", description: "Task Force: collection and vehicle monitoring." },
      { title: "Waste processing", description: "MRF: monitoring for material recovery and processing." },
      { title: "City surveys", description: "Survekshan: surveys and ranking." },
      { title: "One dashboard", description: "Ward scorecards and a Commissioner View." },
    ],
    features: [
      "Live GIS asset map",
      "Facial attendance",
      "Restroom hygiene scoring",
      "Litter-bin monitoring",
      "Ward scorecards",
      "Separate ULB and Commissioner dashboards whose figures match",
    ],
    metrics: [
      { label: "Hygiene score scale", value: "1 to 10" },
      { label: "Daily check coverage", value: "20%" },
    ],
    media: {},
    content: {
      headline: "Every ward, asset and workforce shift in one command view.",
      problem:
        "Sanitation and field operations run across many teams and sources, so leaders see late, partial figures.",
      outcome:
        "One platform where field data, audits and attendance roll up into dashboards that match from ULB to Commissioner.",
      steps: [
        { title: "Capture", description: "A field supervisor takes a geo-tagged photo of the asset." },
        { title: "Score", description: "AI gives a hygiene score from 1 to 10." },
        { title: "Approve", description: "The Sector In-charge reviews and approves." },
        { title: "Review", description: "The City Commissioner reviews. Planned versus actual manpower drives penalty deductions." },
      ],
      faq: [
        {
          q: "How is coverage of assets achieved?",
          a: "Each Daroga covers 20% of assigned assets daily, and the SI checks and approves 20% of those reports daily. This gives 100% coverage 5 times a month.",
        },
        {
          q: "How quickly can a city go live?",
          a: "Go-live on a city's own data takes days. Measurable results appear in about 2 weeks, once all workforce and locations are registered.",
        },
        {
          q: "What counts as an asset?",
          a: "Assets include litter bins, beats and toilets.",
        },
      ],
      notes: "// CONFIRM: module descriptions are summarised from the brief.",
    },
    landingType: "EXTERNAL",
    externalUrl: "https://matrixtrack20.in/",
    order: 1,
    published: true,
  },
  {
    slug: "matrix-track",
    name: "Matrix Track",
    tagline: "Face-recognition attendance for field crews, classrooms and enterprises",
    summary:
      "Face-recognition attendance for one person or a whole crew in a single photo, with geotagged check-ins and leave management. The entry module of Matrix Track 2.0.",
    audience: ["Municipal field workforce", "Enterprises", "Institutions"],
    modules: [
      { title: "Face attendance", description: "Each person checks in with a quick face scan." },
      { title: "Group attendance", description: "Mark a whole crew or classroom with one photo." },
      { title: "Geotagged attendance", description: "Every check-in records where it happened." },
      { title: "Leave management", description: "Track and approve leave." },
    ],
    features: ["Facial recognition", "Group attendance", "Geotagged marks", "Leave management"],
    metrics: [],
    media: {},
    content: {
      headline: "Attendance you can verify, wherever the work happens.",
      problem: "Paper and manual registers are slow to compile and easy to dispute.",
      outcome: "Verified, location-stamped attendance that rolls up into reports.",
      steps: [
        { title: "Enrol", description: "Register staff or students." },
        { title: "Capture", description: "Mark attendance one by one or as a group." },
        { title: "Verify", description: "Face match and location are recorded." },
        { title: "Report", description: "Attendance and leave roll up for managers." },
      ],
      faq: [
        { q: "Is Matrix Track part of Matrix Track 2.0?", a: "Yes. It is the entry module of Matrix Track 2.0." },
        { q: "Can it mark a group at once?", a: "Yes. Group attendance marks a whole crew or classroom from one photo." },
      ],
      notes: "",
    },
    landingType: "EXTERNAL",
    externalUrl: "https://portal.matrixtrack.in/",
    order: 2,
    published: true,
  },
  {
    slug: "insstanto",
    name: "Insstanto",
    tagline: "On-demand home cleaning, maid, driver, electrical and security services",
    summary: "An on-demand services marketplace for homes and businesses.", // CONFIRM wording against insstanto.com (client-rendered, only its title was readable)
    audience: [],
    modules: [],
    features: [],
    metrics: [],
    media: {},
    content: noContent,
    landingType: "EXTERNAL",
    externalUrl: "https://insstanto.com/",
    order: 3,
    published: true,
  },
  {
    slug: "matrix-estate",
    name: "Matrix Estate Management",
    tagline: "We manage it A to Z",
    // Wording follows matrixestate.in (client-rendered; text read from its page bundle). CONFIRM with the team.
    summary:
      "Helps organizations model, manage and audit their physical estate, from campuses down to individual rooms, with AI and dedicated operations.",
    audience: ["Campuses and institutions", "Hospitals and corporate branches", "Organizations with multi-site facilities", "Security heads and guard supervisors"],
    modules: [
      // Guard modules read from matrixestate.in's Guard Patrolling and Guard Management Dashboard pages.
      { title: "Guard patrolling", description: "QR checkpoints and patrol routes in a fixed or any order, night duty rosters, and scans checked against GPS and shift timings." },
      { title: "Guard management dashboard", description: "Live campus patrol map, guard-wise activity, completed and incomplete rounds, and night duty attendance from the Guard Supervisor app." },
      { title: "Organization management", description: "Provision multi-tenant organizations and assign administrators." },
      { title: "Users and memberships", description: "Link user accounts to organizations and keep track of their access." },
      { title: "Roles and permissions", description: "Access scoped by organization, by role, and down to individual rooms." },
      { title: "Physical hierarchy", description: "Organization, Campus, Institute, Building, Floor and Room." },
      { title: "Physical access control", description: "Explicit access granted per room." },
      { title: "Contract intelligence", description: "AI-powered contract analysis with facility hierarchy and service classification." },
    ],
    features: [
      "Multi-tenant data isolation between organizations",
      "Facility complaints and maintenance requests",
      "Facility discussion threads",
      "Live patrol tracking through Matrix Track",
      "Flags for missed rounds, unusually fast rounds and guards who reported but did not patrol",
      "Operations run on site for you",
    ],
    metrics: [],
    media: {},
    content: {
      headline: "Your whole estate, from campus to room, in one place.",
      problem: "Facilities spread across sites and vendors are hard to see, govern and audit together.",
      outcome: "One partner, one unified dashboard, one predictable bill. We deploy the platform and operate your day-to-day facilities.",
      steps: [
        { title: "Model", description: "Set up the estate: campus, institute, building, floor and room." },
        { title: "Assign", description: "Give each user a role scoped to the right part of the estate." },
        { title: "Operate", description: "Raise requests, track patrols and manage services on site." },
        { title: "Audit", description: "Review activity and contracts across the estate." },
      ],
      faq: [
        { q: "Is data shared between organizations?", a: "No. Data stays isolated between organizations at every level." },
        { q: "How do we know the guards did their rounds?", a: "Guards scan a QR code at each checkpoint. Each scan can be checked against GPS and shift timings, and the dashboard flags missed, incomplete or unusually fast rounds." },
        { q: "Can you run operations for us?", a: "Yes. We deploy the platform, operate day-to-day facilities, and add modules as requirements grow." },
      ],
      notes: "// CONFIRM: copy summarised from matrixestate.in.",
    },
    landingType: "EXTERNAL",
    externalUrl: "https://matrixestate.in/",
    order: 4,
    published: true,
  },
  {
    slug: "mrf-management",
    name: "MRF Management",
    tagline: "Run a Material Recovery Facility from gate to invoice",
    // Summarised from docs/SOFTWARE_OVERVIEW.md. Plant and city names left out on purpose (no deployments named). CONFIRM name and wording.
    summary:
      "Management software for Material Recovery Facilities: vehicle weighing, sorting, machines, maintenance, stock, sales, billing, cash, staff and security in one system.",
    audience: ["Material Recovery Facility operators", "Plant heads and supervisors", "Organizations running more than one plant"],
    modules: [
      { title: "Gate and weighing", description: "Security gate entries, weigh-in and weigh-out with live weighbridge readings and approvals for manual or underweight entries." },
      { title: "Sorting and production", description: "Worker-wise live sorting, baling reports, production and stock ledgers." },
      { title: "Machines and maintenance", description: "Shredder and trommel logs, fire pump checks and maintenance checklists with photos." },
      { title: "Stock and inventory", description: "Stock position register, dispatches, audits and inward-to-dispatch flow." },
      { title: "Sales and billing", description: "Material and cash sales, tax invoices, bill logs and Tally voucher export." },
      { title: "People, security and housekeeping", description: "Biometric attendance, night patrolling and hourly cleaning compliance." },
    ],
    features: [
      "Live weighbridge weight with a record of how each weight was entered",
      "Plant-wise access with fine-grained permissions",
      "Daily analysis dashboards and report downloads",
      "Petty cash and income cashbooks",
      "Automatic WhatsApp summaries and dispatch messages",
      "Web app plus an Android and iOS app",
    ],
    metrics: [],
    media: {},
    content: {
      headline: "Every truck, bale and bill at your plant, on one record.",
      problem: "A recovery plant runs on weighbridge slips, sorting sheets, machine logs and cash books kept in different places.",
      outcome: "One system where inward weight, sorting, stock, sales and staff records connect, with dashboards for plant heads.",
      steps: [
        { title: "Weigh in", description: "Vehicles are logged at the gate and weighed with live weighbridge readings." },
        { title: "Sort and process", description: "Sorting, baling and machine runs are recorded by shift and worker." },
        { title: "Sell and bill", description: "Dispatches are weighed out, approved and invoiced." },
        { title: "Review", description: "Plant heads see daily dashboards and automatic summaries." },
      ],
      faq: [
        { q: "Can one team manage several plants?", a: "Yes. Each user is assigned one or more plants, and access is set by plant and by permission." },
        { q: "Is there a mobile app?", a: "Yes. An Android and iOS app covers a smaller set of features, including inward entries, sorting, sales and attendance." },
      ],
      notes: "// CONFIRM: copy summarised from docs/SOFTWARE_OVERVIEW.md.",
    },
    landingType: "EXTERNAL",
    externalUrl: "https://solaris.humanmatrix.online/",
    order: 5,
    published: true,
  },
];
