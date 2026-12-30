export interface Chapter {
  stage: string;
  owner: string;
  check: string;
  title: string;
  text: string;
  next?: string;
  record: string;
  status: "Approved" | "Pending review" | "Needs revision";
}

export interface Project {
  id: string;
  name: string;
  industry: string;
  question: string;
  chapters: Chapter[];
  summary: string;
  story: string[];
  features: string[];
  stack: string[];
  disclosure: string;
  demo?: { label: string; url: string };
}

export const commercialSystems: Project[] = [
  {
    id: "pimascor",
    name: "PIMASCOR",
    industry: "Logistics",
    question: "What did that shipment cost?",
    chapters: [
      {
        title: "The coordinator requests cash",
        text: "Before dispatch, the coordinator estimates port fees and transport costs. PIMASCOR keeps the request with the shipment.",
        next: "Who approves it?",
        stage: "Budget",
        owner: "Operations coordinator",
        check: "Which port and transport costs need cash before dispatch?",
        record: "Shipment budget",
        status: "Approved",
      },
      {
        title: "The manager checks the rate",
        text: "The manager compares the estimate with the client’s rate. After approval, finance records the cash release against the shipment.",
        next: "Do the receipts match?",
        stage: "Approval",
        owner: "Manager",
        check: "Does the quoted rate cover the estimated trip costs?",
        record: "Cash release",
        status: "Approved",
      },
      {
        title: "Finance checks the receipts",
        text: "Finance matches each receipt to the cash advance. The reviewer checks any gap before closing the trip.",
        next: "What goes on the bill?",
        stage: "Receipts",
        owner: "Finance staff",
        check: "Which receipts account for the advance, and how much is still outstanding?",
        record: "Expense reconciliation",
        status: "Pending review",
      },
      {
        title: "Billing totals the trip",
        text: "Billing applies payments and credits. The manager can now compare the shipment’s cost with what it earned.",
        stage: "Billing",
        owner: "Billing staff",
        check: "Which costs belong on this statement after credits and payments?",
        record: "Statement of account",
        status: "Approved",
      },
    ],
    summary: "Match trip expenses to receipts and check the margin on a shipment.",
    story: [
      "When the budget sits in a spreadsheet and approval is in a chat, finance has to reconstruct the trip.",
      "I linked advances, receipts and payments to each shipment. Finance can open the receipt and check who approved the expense.",
      "The schedule allowed a month. Staff tried the prototype in week one and checked fixes in week two. Handover took about two weeks in all.",
    ],
    features: ["Trip budgets and approval history", "Cash advances and expense reconciliation", "Statements, credit memos and collections", "Shipment margins", "Protected R2 files, incident reports and support tickets"],
    stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Cloudflare R2", "Docker Compose", "PWA"],
    disclosure: "This workspace uses sample data and separate demo credentials. It simulates email delivery.",
    demo: { label: "Synthetic demo workspace", url: "https://pimascor.delegateops.business" },
  },
  {
    id: "accustandard",
    name: "Accustandard",
    industry: "Medical supplies",
    question: "Which lot went to the clinic?",
    chapters: [
      {
        title: "Purchasing specifies the order",
        text: "Purchasing lists the required items and specifications. The warehouse checks deliveries against that order.",
        next: "What gets scanned?",
        stage: "Purchase",
        owner: "Purchasing staff",
        check: "Which product specifications should the warehouse check on arrival?",
        record: "Purchase order",
        status: "Approved",
      },
      {
        title: "Receiving scans the batch",
        text: "Staff scan the barcode or QR code. They record the lot, serial number, expiry date and any discrepancies.",
        next: "What if it expires soon?",
        stage: "Inspection",
        owner: "Receiving staff",
        check: "Do the batch, serial numbers and expiry dates match the delivery?",
        record: "Receiving inspection",
        status: "Approved",
      },
      {
        title: "A reviewer holds one lot",
        text: "A batch is close to expiry. The reviewer places it on hold so the warehouse knows to skip it.",
        next: "Which lot ships?",
        stage: "Hold",
        owner: "Quality reviewer",
        check: "Which short-dated units should stay off the picking list?",
        record: "Stock hold",
        status: "Needs revision",
      },
      {
        title: "Dispatch picks a cleared lot",
        text: "The clinic’s delivery record identifies the lot. Staff can trace it back to the inspection and supplier.",
        stage: "Dispatch",
        owner: "Dispatch staff",
        check: "Which cleared batch belongs on this clinic’s order?",
        record: "Delivery record",
        status: "Approved",
      },
    ],
    summary: "Trace a clinic delivery back to its supplier, lot and expiry date.",
    story: [
      "A clinic asks which batch it received. A stock count alone can’t answer that.",
      "I linked each lot to its inspection and sales order. Staff can trace the delivery and check which units are still available.",
    ],
    features: ["Supplier and product records", "Receiving inspections", "Lot, serial and expiry tracking", "Barcode and QR scanning", "Quotes, orders and picking", "Dispatch, billing and collections"],
    stack: ["Next.js", "React", "TypeScript", "Go", "Chi", "PostgreSQL", "GORM"],
    disclosure: "Some screens simulate staff roles. The QuickBooks export queue is a simulation. This case study makes no claim of medical certification.",
  },
  {
    id: "le-mans",
    name: "Le Mans Service Plus",
    industry: "Auto repair",
    question: "Who approved the extra repair?",
    chapters: [
      {
        title: "The advisor checks the car",
        text: "The advisor records the mileage, condition and owner’s complaint. The technician uses these notes during inspection.",
        next: "What needs fixing?",
        stage: "Intake",
        owner: "Service advisor",
        check: "What was the mileage and what did the owner report?",
        record: "Intake checklist",
        status: "Approved",
      },
      {
        title: "The owner reviews the estimate",
        text: "The technician lists the repairs and parts. The owner checks the itemized estimate before work begins.",
        next: "What if the job changes?",
        stage: "Estimate",
        owner: "Technician",
        check: "Which repairs and parts did the owner agree to?",
        record: "Repair estimate",
        status: "Approved",
      },
      {
        title: "The owner gets a new price",
        text: "A suspension part is worn. The advisor asks the owner to approve the extra cost before the mechanic fits it.",
        next: "What happens at pickup?",
        stage: "Extra work",
        owner: "Vehicle owner",
        check: "Should the mechanic fit the additional part at the revised price?",
        record: "Additional work",
        status: "Pending review",
      },
      {
        title: "The cashier checks the release",
        text: "The advisor can show when the owner approved each repair. After the road test and payment, staff issue a gate pass.",
        stage: "Pickup",
        owner: "Cashier",
        check: "Has the car passed the road test and has the owner paid?",
        record: "Vehicle release",
        status: "Approved",
      },
    ],
    summary: "Check who agreed to each repair before billing the owner.",
    story: [
      "A phone call can settle the price of an extra repair. At pickup, the cashier still needs a record of that decision.",
      "I added a separate approval for extra work. The advisor can show the owner the price, parts and time of approval.",
    ],
    features: ["Vehicle intake and inspections", "Estimates and additional work", "Technician assignments and work orders", "Parts and supplier costs", "Quality checks, collections and release history"],
    stack: ["Next.js", "React", "TypeScript", "Go", "PostgreSQL", "sqlc"],
    disclosure: "I documented a working local application. Public hosting, external file storage and production sign-in remain unverified.",
  },
  {
    id: "padang",
    name: "Padang ERP Lite",
    industry: "Construction",
    question: "What can the crew bill for?",
    chapters: [
      {
        title: "The manager sets the budget",
        text: "The estimator and project manager divide the signed quote into work packages. Each gets a budget for tracking purchases.",
        next: "How much is done?",
        stage: "Budget",
        owner: "Project manager",
        check: "What was the agreed cost of each work package?",
        record: "Project budget",
        status: "Approved",
      },
      {
        title: "The engineer records progress",
        text: "The engineer documents a completed milestone. The manager checks the work against materials purchased for the job.",
        next: "What changed on site?",
        stage: "Progress",
        owner: "Site engineer",
        check: "What evidence shows the crew reached the milestone?",
        record: "Progress report",
        status: "Approved",
      },
      {
        title: "The client requests a change",
        text: "The team prices the extra work. A reviewer checks the variation order before the budget changes.",
        next: "How much is due?",
        stage: "Changes",
        owner: "Project reviewer",
        check: "What extra work did the client request and how much will it cost?",
        record: "Variation order",
        status: "Pending review",
      },
      {
        title: "Accounting calculates the claim",
        text: "Accounting bills for approved work, less the amount the client holds back. The claim shows what’s due now and later.",
        stage: "Claim",
        owner: "Project accountant",
        check: "What can be billed now and how much will the client retain?",
        record: "Progress claim",
        status: "Approved",
      },
    ],
    summary: "Bill for completed work and track what the client holds back.",
    story: [
      "When materials cost more than expected, the project manager needs to know why. Did prices rise or did the client change the job?",
      "I grouped purchases and approved changes by work package. The manager can compare each budget with work completed and see what’s left to bill.",
    ],
    features: ["Estimates, contracts and work packages", "Purchasing and material inventory", "Progress evidence and variation orders", "Claims, retention and collections", "Payables, disbursements and project margins"],
    stack: ["Next.js", "React", "TypeScript", "Go", "Chi", "PostgreSQL", "sqlc", "OpenAPI"],
    disclosure: "The preview shows dashboards and read-only records. Editing, approvals, payments, uploads and QuickBooks exports remain incomplete in the preview.",
  },
];

export const educationalDemo = {
  id: "iron-district",
  name: "Iron District",
  industry: "Classroom project",
  summary: "Try a cart and review a sample order in an installable storefront.",
  story: [
    "I built this free storefront for a college Information Systems class. Students can filter equipment and edit a cart on a phone or desktop.",
    "Cloudflare hosts the catalog and runs the store without a dedicated virtual machine.",
  ],
  features: ["Product specifications", "Cart quantities and order summary", "Progressive web app manifest"],
  stack: ["TypeScript", "Cloudflare Workers", "Cloudflare D1 / Edge Storage"],
  disclosure: "This educational example takes no real orders or payments.",
  demo: { label: "Educational storefront demo", url: "https://irondistrict.delegateops.business" },
};
