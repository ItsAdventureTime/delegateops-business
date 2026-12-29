export type StatusTone = "ok" | "warn" | "err" | "info";

export interface LedgerTraceRow {
  step: string;
  actor: string;
  action: string;
  record: string;
  statusLabel: string;
  statusTone: StatusTone;
}

export interface ApprovalWorkflowTab {
  id: string;
  tabLabel: string;
  systemName: string;
  dossierAnchor: string;
  problemSummary: string;
  rows: LedgerTraceRow[];
  auditOutcome: string;
}

export interface SpecimenStep {
  role: string;
  action: string;
  record: string;
  statusLabel: string;
  statusTone: StatusTone;
}

export interface SystemDossier {
  id: string;
  anchor: string;
  name: string;
  industry: string;
  badgeLabel: string;
  badgeTone: StatusTone;
  publicDemoUrl?: string;
  publicDemoHost?: string;
  summaryProblem: string;
  storyParagraphs: string[];
  specimenTitle: string;
  specimenSteps: SpecimenStep[];
  capabilities: string[];
  stack: string[];
  scopeDisclosure: string;
}

export interface CapabilityRow {
  domain: string;
  operationalProblem: string;
  whatDelegateOpsDelivers: string;
}

export interface DeliveryPhase {
  phase: string;
  title: string;
  detail: string;
}

export interface StewardshipFunction {
  nistFunction: string;
  smbQuestion: string;
  operationalPractice: string;
}

export interface DomainEntry {
  hostname: string;
  url?: string;
  badgeLabel: string;
  badgeTone: StatusTone;
  purpose: string;
}

export const approvalWorkflows: ApprovalWorkflowTab[] = [
  {
    id: "logistics",
    tabLabel: "Logistics finance",
    systemName: "PIMASCOR",
    dossierAnchor: "#work-pimascor",
    problemSummary:
      "Connects shipment budget requests, cash disbursements, expense receipts, and client statements of account on one record.",
    rows: [
      {
        step: "01",
        actor: "Operations coordinator",
        action: "Files shipment budget request before dispatch",
        record: "Shipment & cost estimate",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "02",
        actor: "Management reviewer",
        action: "Checks tariff margin and authorizes release",
        record: "Role-gated approval log",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "03",
        actor: "Finance staff",
        action: "Matches field receipts against released cash",
        record: "Liquidation & variance entry",
        statusLabel: "Pending review",
        statusTone: "warn",
      },
      {
        step: "04",
        actor: "Billing & collections",
        action: "Issues statement of account and allocates payment",
        record: "Per-shipment profitability",
        statusLabel: "Approved",
        statusTone: "ok",
      },
    ],
    auditOutcome:
      "Management sees exact cash out, liquidated receipts, and net margin per shipment without reconciling separate spreadsheets.",
  },
  {
    id: "medical",
    tabLabel: "Medical inventory",
    systemName: "Accustandard",
    dossierAnchor: "#work-accustandard",
    problemSummary:
      "Tracks lot numbers, serial identifiers, and expiration dates from supplier purchase orders through warehouse dispatch.",
    rows: [
      {
        step: "01",
        actor: "Purchasing staff",
        action: "Issues supplier purchase order with item specs",
        record: "PO register",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "02",
        actor: "Warehouse receiving",
        action: "Scans barcode/QR and logs lot, serial, and expiry",
        record: "Receiving inspection sheet",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "03",
        actor: "Quality check",
        action: "Holds short-dated batch before stock release",
        record: "Quarantine adjustment note",
        statusLabel: "Needs revision",
        statusTone: "err",
      },
      {
        step: "04",
        actor: "Commercial dispatch",
        action: "Picks cleared lots against approved sales order",
        record: "Delivery & billing ledger",
        statusLabel: "Approved",
        statusTone: "ok",
      },
    ],
    auditOutcome:
      "Every dispatched unit stays tied to its incoming supplier batch, serial record, and remaining shelf life.",
  },
  {
    id: "automotive",
    tabLabel: "Workshop service",
    systemName: "Le Mans Service Plus",
    dossierAnchor: "#work-le-mans",
    problemSummary:
      "Keeps vehicle inspections, customer repair sign-offs, bay parts usage, and release billing aligned across the shop floor.",
    rows: [
      {
        step: "01",
        actor: "Service advisor",
        action: "Logs vehicle intake, mileage, and owner complaint",
        record: "Intake checklist",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "02",
        actor: "Lead technician",
        action: "Submits bay inspection findings and parts list",
        record: "Itemized repair estimate",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "03",
        actor: "Vehicle owner",
        action: "Reviews additional part found during teardown",
        record: "Supplemental work sign-off",
        statusLabel: "Pending review",
        statusTone: "warn",
      },
      {
        step: "04",
        actor: "Cashier & QA",
        action: "Verifies road-test pass and settles final invoice",
        record: "Vehicle release gate pass",
        statusLabel: "Approved",
        statusTone: "ok",
      },
    ],
    auditOutcome:
      "Technicians only install authorized parts, and every extra repair carries an explicit customer approval timestamp.",
  },
  {
    id: "construction",
    tabLabel: "Construction control",
    systemName: "Padang ERP Lite",
    dossierAnchor: "#work-padang",
    problemSummary:
      "Compares approved cost baselines against site purchases, variation orders, progress billing, and retention balances.",
    rows: [
      {
        step: "01",
        actor: "Estimator & PM",
        action: "Locks contract quotation into work-package budget",
        record: "Approved cost baseline",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "02",
        actor: "Site engineer",
        action: "Uploads accomplishment progress for milestone claim",
        record: "Accomplishment register",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        step: "03",
        actor: "Commercial control",
        action: "Evaluates scope change before adjusting ceiling",
        record: "Variation order request",
        statusLabel: "Pending review",
        statusTone: "warn",
      },
      {
        step: "04",
        actor: "Project accounting",
        action: "Computes progress billing less retention holdback",
        record: "Project profitability view",
        statusLabel: "Approved",
        statusTone: "ok",
      },
    ],
    auditOutcome:
      "Owners see committed material costs, unbilled accomplishments, and retention receivables before a project overruns.",
  },
];

export const commercialSystems: SystemDossier[] = [
  {
    id: "pimascor",
    anchor: "work-pimascor",
    name: "PIMASCOR",
    industry: "Logistics and operational financial management",
    badgeLabel: "Synthetic demo workspace",
    badgeTone: "warn",
    publicDemoUrl: "https://pimascor.delegateops.business",
    publicDemoHost: "pimascor.delegateops.business",
    summaryProblem:
      "Ties shipment operations directly to budget approvals, cash disbursements, expense liquidation, billing, and collections.",
    storyParagraphs: [
      "In freight and logistics operations, money moves before an invoice goes out. Staff request trip budgets, cash gets disbursed for port and transport expenses, receipts come back days later, and billing has to recover billable charges through statements of account. When those steps live in separate spreadsheets and chat threads, management cannot tell whether an active shipment is making or losing money.",
      "PIMASCOR brings operational and financial records onto a single timeline. Every budget request, approval decision, disbursement, liquidated expense, credit memo, and client collection attaches to the shipment itself, complete with protected document attachments and a permanent audit trail.",
      "Originally scoped for a one-month schedule, Juan Karlo delivered the system from initial planning to handover in roughly two weeks: week one covered workflow design, build, and prototype review; week two handled operational testing, corrections, and final revisions. That two-week turnaround reflects this specific engagement rather than a fixed timeline for every project.",
    ],
    specimenTitle: "Shipment financial lifecycle (Illustrative workflow specimen)",
    specimenSteps: [
      {
        role: "Operations",
        action: "Shipment & trip budget",
        record: "Request + route sheet",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Treasury",
        action: "Disbursement & liquidation",
        record: "Receipts + R2 attachments",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Receivables",
        action: "Billing & statement of account",
        record: "SOA + credit memos",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Management",
        action: "Collections & shipment margin",
        record: "Allocation + audit log",
        statusLabel: "Approved",
        statusTone: "ok",
      },
    ],
    capabilities: [
      "Shipment & budget requests",
      "Role-based financial approvals",
      "Disbursement & expense liquidation",
      "Statements of account & collections",
      "Payment allocation & credit memos",
      "Per-shipment profitability",
      "Protected R2 attachments & audit history",
      "Incident reports & support tickets",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Cloudflare R2",
      "Docker Compose",
      "PWA",
    ],
    scopeDisclosure:
      "The public link opens a synthetic demonstration workspace with simulated email delivery and demo credentials isolated from any client production environment.",
  },
  {
    id: "accustandard",
    anchor: "work-accustandard",
    name: "Accustandard",
    industry: "Medical supplies and equipment distribution",
    badgeLabel: "Case study • Portfolio conversion",
    badgeTone: "info",
    summaryProblem:
      "Follows medical inventory by lot number, serial identifier, and expiration date from supplier receiving through customer delivery.",
    storyParagraphs: [
      "Distributors of medical supplies and equipment cannot treat stock as interchangeable item counts. Warehouse and commercial teams have to know which supplier purchase order brought a batch in, whether incoming units passed receiving inspection, when reagents or consumables expire, and which exact serial number went to a hospital or clinic.",
      "Accustandard connects purchasing, receiving inspections, barcode and QR scanning, lot and expiration tracking, sales quotations, picking, dispatch, and collections in one commercial system so stock adjustments and customer deliveries stay traceable.",
    ],
    specimenTitle: "Traceable stock & order pipeline (Illustrative workflow specimen)",
    specimenSteps: [
      {
        role: "Procurement",
        action: "Supplier PO & receiving",
        record: "Inspection + discrepancy log",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Inventory",
        action: "Barcode / QR lot capture",
        record: "Lot, serial & expiry ledger",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Sales",
        action: "Quotation to sales order",
        record: "Allocated stock reservation",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Finance preview",
        action: "Dispatch, billing & export queue",
        record: "Simulated accounting queue",
        statusLabel: "Pending review",
        statusTone: "warn",
      },
    ],
    capabilities: [
      "Supplier & product catalog",
      "Purchase orders & receiving inspections",
      "Lot, batch, serial & expiration tracking",
      "Barcode & QR code scanning",
      "Quotations & sales orders",
      "Picking, dispatch & delivery",
      "Billing, collections & stock adjustments",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Go",
      "Chi",
      "PostgreSQL",
      "GORM",
    ],
    scopeDisclosure:
      "Portfolio conversion status: selected workflows remain frontend previews using simulated roles, and the QuickBooks export runs as a simulated queue. No live external accounting integration or medical regulatory certification is claimed.",
  },
  {
    id: "le-mans",
    anchor: "work-le-mans",
    name: "Le Mans Service Plus",
    industry: "Automotive repair and workshop management",
    badgeLabel: "Case study • Portfolio conversion",
    badgeTone: "info",
    summaryProblem:
      "Coordinates vehicle intake, bay inspections, customer repair authorization, technician work orders, parts costs, and vehicle release.",
    storyParagraphs: [
      "Auto repair shops lose money and customer trust when diagnostic findings, verbal repair approvals, and spare-parts purchases get separated. If a mechanic uncovers worn suspension components mid-job and installs parts before an advisor confirms the updated price with the owner, billing disputes happen at pickup.",
      "Le Mans Service Plus structures the workshop floor from arrival to gate release. Advisors record intake conditions, technicians log inspection results, estimates require customer authorization, and additional work discovered during repair routes through an explicit sign-off step before parts costs hit the final bill.",
    ],
    specimenTitle: "Workshop bay & release flow (Illustrative workflow specimen)",
    specimenSteps: [
      {
        role: "Service desk",
        action: "Vehicle intake & inspection",
        record: "Condition & diagnostic log",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Customer gate",
        action: "Estimate & extra-work sign-off",
        record: "Authorized scope ceiling",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Shop floor",
        action: "Technician bay & parts tracking",
        record: "Work order + supplier cost",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "QA & Cashier",
        action: "Quality check, billing & release",
        record: "Payment + service history",
        statusLabel: "Approved",
        statusTone: "ok",
      },
    ],
    capabilities: [
      "Customer & vehicle intake",
      "Diagnostic inspections & repair estimates",
      "Customer scope & add-on authorization",
      "Technician assignment & work orders",
      "Parts usage & supplier cost tracking",
      "Quality assurance checks",
      "Billing, collections & vehicle release history",
    ],
    stack: ["Next.js", "React", "TypeScript", "Go", "PostgreSQL", "sqlc"],
    scopeDisclosure:
      "Documented from a working local application environment during portfolio conversion; public domain routing, external attachment storage, and production authentication are not represented as publicly deployed.",
  },
  {
    id: "padang",
    anchor: "work-padang",
    name: "Padang ERP Lite",
    industry: "Construction and fabrication project control",
    badgeLabel: "Case study • Partial demo scope",
    badgeTone: "info",
    summaryProblem:
      "Monitors project cost baselines, purchasing, work packages, accomplishment evidence, variation orders, retention, and progress billing.",
    storyParagraphs: [
      "Construction and fabrication firms commit to contract prices months before final delivery, then manage material price shifts, subcontractor disbursements, and client variation orders across the build. Without a shared cost baseline, management often discovers margin erosion only after project closeout.",
      "Padang ERP Lite organizes project control around contracts, cost baselines, work packages, and accomplishment evidence so progress billing, retention balances, and accounts payable stay measurable against the original estimate.",
    ],
    specimenTitle: "Project cost & billing control (Illustrative workflow specimen)",
    specimenSteps: [
      {
        role: "Estimating",
        action: "Quotation, contract & baseline",
        record: "Locked work-package budget",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Procurement & site",
        action: "Purchasing & accomplishment logs",
        record: "Material receipts + progress",
        statusLabel: "Approved",
        statusTone: "ok",
      },
      {
        role: "Commercial",
        action: "Variation orders & billing",
        record: "Progress claim + retention",
        statusLabel: "Pending review",
        statusTone: "warn",
      },
      {
        role: "Demo boundary",
        action: "Read-only registers & dashboards",
        record: "Write/export flows scoped only",
        statusLabel: "Pending review",
        statusTone: "warn",
      },
    ],
    capabilities: [
      "Estimates, quotations & contracts",
      "Cost baselines & work packages",
      "Purchasing & material inventory",
      "Accomplishment evidence & variation orders",
      "Progress billing, retention & collections",
      "Accounts payable & disbursements",
      "Project profitability & closeout registers",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Go",
      "Chi",
      "PostgreSQL",
      "sqlc",
      "OpenAPI",
    ],
    scopeDisclosure:
      "The documented portfolio build provides operational dashboards and read-only registers; record editing, approval mutations, payment posting, file uploads, and QuickBooks exports remain incomplete in the demo environment.",
  },
];

export const educationalDemo: SystemDossier = {
  id: "iron-district",
  anchor: "work-iron-district",
  name: "Iron District",
  industry: "E-commerce and fitness equipment storefront",
  badgeLabel: "Educational storefront demo",
  badgeTone: "info",
  publicDemoUrl: "https://irondistrict.delegateops.business",
  publicDemoHost: "irondistrict.delegateops.business",
  summaryProblem:
    "Demonstrates catalog browsing, cart state, responsive progressive web app behavior, and serverless Cloudflare deployment for an Information Systems class.",
  storyParagraphs: [
    "Juan Karlo built Iron District free of charge for a college student's Information Systems class, separate from the four commercial systems delivered through Bridge Consulting Inc.",
    "The storefront shows how a lightweight retail catalog, shopping cart workflow, and installable progressive web interface run on serverless Cloudflare infrastructure without maintaining traditional virtual machines.",
  ],
  specimenTitle: "Serverless storefront flow (Illustrative workflow specimen)",
  specimenSteps: [
    {
      role: "Catalog edge",
      action: "Equipment browse & filter",
      record: "Product & variant schema",
      statusLabel: "Approved",
      statusTone: "ok",
    },
    {
      role: "Client state",
      action: "Cart & quantity validation",
      record: "Responsive PWA session",
      statusLabel: "Approved",
      statusTone: "ok",
    },
    {
      role: "Checkout demo",
      action: "Order summary & demonstration flow",
      record: "Academic sandbox order",
      statusLabel: "Approved",
      statusTone: "ok",
    },
    {
      role: "Infrastructure",
      action: "Cloudflare serverless delivery",
      record: "Edge static + Worker runtime",
      statusLabel: "Approved",
      statusTone: "ok",
    },
  ],
  capabilities: [
    "Product catalog & equipment specs",
    "Shopping cart state management",
    "Responsive mobile & desktop storefront",
    "Progressive Web App manifest",
    "Cloudflare serverless hosting",
  ],
  stack: [
    "TypeScript",
    "Responsive Web UI",
    "Progressive Web App",
    "Cloudflare Workers",
    "Cloudflare D1 / Edge Storage",
  ],
  scopeDisclosure:
    "Educational demonstration built for university coursework; no real merchandise orders or payments are processed.",
};

export const capabilityRows: CapabilityRow[] = [
  {
    domain: "Business operations support",
    operationalProblem:
      "Staff rely on unwritten habits, scattered spreadsheets, and informal chat approvals with unclear handoffs.",
    whatDelegateOpsDelivers:
      "Workflow maps, standard operating procedures, approval and responsibility matrices, and management reporting structures written in plain language.",
  },
  {
    domain: "Custom business software",
    operationalProblem:
      "Off-the-shelf tools either miss industry-specific financial controls or charge per-seat fees for features a 4–9 person team never touches.",
    whatDelegateOpsDelivers:
      "Internal web applications, operational dashboards, inventory and lot trackers, workshop job systems, and billing ledgers built around actual staff roles.",
  },
  {
    domain: "Business process automation",
    operationalProblem:
      "Managers manually chase status updates, copy figures across files, and re-type recurring billing or dispatch documents.",
    whatDelegateOpsDelivers:
      "Role-based approval routing, status reminders, generated statements and gate passes, and clean data handoffs between operational steps.",
  },
  {
    domain: "Managed application services",
    operationalProblem:
      "Small businesses need dependable internal software without hiring an in-house DevOps or database administrator.",
    whatDelegateOpsDelivers:
      "Linux container hosting, PostgreSQL administration, Cloudflare R2 / S3 object storage, routine security updates, automated backups, and recovery checks.",
  },
  {
    domain: "Technical consulting & remote support",
    operationalProblem:
      "Owners evaluating vendors, migrations, or digital workspace changes want practical technical advice tied to daily operations.",
    whatDelegateOpsDelivers:
      "Requirements analysis, architecture and feasibility reviews, software evaluation, deployment planning, and structured remote technical assistance.",
  },
];

export const deliveryPhases: DeliveryPhase[] = [
  {
    phase: "Phase 1",
    title: "Discovery",
    detail:
      "Observe how a transaction starts, which 4–9 core users touch it, and where records stall or duplicate.",
  },
  {
    phase: "Phase 2",
    title: "Workflow mapping",
    detail:
      "Document transaction states, required approvals, financial controls, rejection paths, and management reports.",
  },
  {
    phase: "Phase 3",
    title: "Interface design",
    detail:
      "Shape screens, forms, and ledgers around real job titles, then review usability directly with client staff.",
  },
  {
    phase: "Phase 4",
    title: "Engineering",
    detail:
      "Build relational PostgreSQL schemas, backend rules, APIs, role permissions, and responsive web interfaces.",
  },
  {
    phase: "Phase 5",
    title: "Validation",
    detail:
      "Verify financial calculations, access boundaries, and common error scenarios alongside operational reviewers.",
  },
  {
    phase: "Phase 6",
    title: "Handover",
    detail:
      "Provision hosting, domains, object storage, and backup schedules, then deliver clear operating documentation.",
  },
  {
    phase: "Phase 7",
    title: "Managed care",
    detail:
      "Monitor uptime, patch dependencies, test backup restoration readiness, and support scoped improvements.",
  },
];

export const stewardshipFunctions: StewardshipFunction[] = [
  {
    nistFunction: "Govern",
    smbQuestion: "Who owns technical risk and operational access decisions?",
    operationalPractice:
      "Define explicit ownership between business management (approvals, user roles, data policy) and Delegate Ops (runtime maintenance and documented handover).",
  },
  {
    nistFunction: "Identify",
    smbQuestion: "Which systems, databases, and attachments hold critical records?",
    operationalPractice:
      "Keep a plain inventory of application containers, PostgreSQL schemas, object-storage buckets, domains, and third-party dependencies.",
  },
  {
    nistFunction: "Protect",
    smbQuestion: "How are financial approvals, credentials, and files safeguarded?",
    operationalPractice:
      "Enforce role-based permissions inside the application, TLS reverse proxies, isolated secrets, routine OS/package updates, and offsite encrypted backups.",
  },
  {
    nistFunction: "Detect",
    smbQuestion: "How do we notice failed jobs, errors, or unusual activity early?",
    operationalPractice:
      "Maintain uptime checks, container and database logs, and application-level audit histories showing who approved or altered a transaction.",
  },
  {
    nistFunction: "Respond",
    smbQuestion: "What happens when a deployment issue or incident is reported?",
    operationalPractice:
      "Follow a direct founder escalation path to isolate affected services, inspect logs, preserve evidence, and communicate status without agency layers.",
  },
  {
    nistFunction: "Recover",
    smbQuestion: "Can operations resume cleanly if hardware or software fails?",
    operationalPractice:
      "Pair scheduled database and storage backups with documented restoration steps so historical transactions and attachments remain recoverable.",
  },
];

export const domainDirectory: DomainEntry[] = [
  {
    hostname: "delegateops.business",
    url: "https://delegateops.business",
    badgeLabel: "Master practice",
    badgeTone: "ok",
    purpose:
      "Primary organizational ledger, capability reference, case dossiers, and selective inquiry point for Delegate Ops Business Support Services.",
  },
  {
    hostname: "pimascor.delegateops.business",
    url: "https://pimascor.delegateops.business",
    badgeLabel: "Synthetic demo workspace",
    badgeTone: "warn",
    purpose:
      "Public demonstration of the PIMASCOR logistics and operational financial management application using synthetic data.",
  },
  {
    hostname: "irondistrict.delegateops.business",
    url: "https://irondistrict.delegateops.business",
    badgeLabel: "Educational storefront demo",
    badgeTone: "info",
    purpose:
      "Public demonstration of the free college Information Systems e-commerce storefront, separate from commercial client engagements.",
  },
  {
    hostname: "sign.delegateops.business",
    badgeLabel: "Historical signing environment",
    badgeTone: "info",
    purpose:
      "Previously configured Documenso instance for business document signing; listed for historical domain accuracy and not active as a public demo.",
  },
];
