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
  demoAction: string;
  demo?: { label: string; url: string };
}

export const commercialSystems: Project[] = [
  {
    id: "logistics",
    name: "Logistics",
    industry: "Logistics",
    demoAction: "Follow a sample shipment",
    question: "What did that shipment cost?",
    chapters: [
      {
        title: "Cash for the trip",
        text: "Before the truck leaves, your coordinator requests cash for port fees and transport. The shipment record shows the estimate.",
        next: "Who approves it?",
        stage: "Budget",
        owner: "Operations coordinator",
        check: "How much cash does the team need for this trip?",
        record: "Shipment budget",
        status: "Approved",
      },
      {
        title: "The manager reviews the request",
        text: "Your manager checks whether the client’s rate covers the trip. After approval, finance records the advance.",
        next: "What did we spend?",
        stage: "Approval",
        owner: "Manager",
        check: "Does the client’s rate cover the estimated costs?",
        record: "Cash release",
        status: "Approved",
      },
      {
        title: "Do the receipts add up?",
        text: "Finance matches receipts to the advance. If the totals differ, the team checks why.",
        next: "What’s the margin?",
        stage: "Receipts",
        owner: "Finance staff",
        check: "How much of the advance still needs a receipt?",
        record: "Expense reconciliation",
        status: "Pending review",
      },
      {
        title: "What’s left after expenses",
        text: "Subtract the trip’s expenses from its revenue to get your margin. Billing applies payments and credits to the statement.",
        stage: "Billing",
        owner: "Billing staff",
        check: "After credits and payments, how much does the client owe?",
        record: "Statement of account",
        status: "Approved",
      },
    ],
    summary: "Check what a shipment earned after port fees and transport.",
    story: [
      "A receipt arrives days late. Which trip was it for? The budget is in a spreadsheet and the approval is buried in a chat.",
      "I linked advances, receipts and payments to each shipment. Open a trip and you can see who approved the expense.",
      "We allowed a month for this project. Staff tried the prototype in week one and checked the fixes in week two. I handed it over in about two weeks.",
    ],
    features: ["Trip budgets and approval history", "Cash advances and expense reconciliation", "Statements, credit memos and collections", "Shipment margins", "Protected R2 files, incident reports and support tickets"],
    stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Cloudflare R2", "Docker Compose", "PWA"],
    disclosure: "The demo has its own sign-in and uses sample records. It simulates email delivery.",
    demo: {
      label: "Synthetic demo workspace",
      url: "https://pimascor.delegateops.business",
    },
  },
  {
    id: "medical-supplies",
    name: "Medical supplies",
    industry: "Medical supplies",
    demoAction: "Trace a delivery by lot number",
    question: "Which lot went to the clinic?",
    chapters: [
      {
        title: "Start with the purchase order",
        text: "Purchasing lists the supplies and specifications. Warehouse staff check the delivery against that list.",
        next: "What gets scanned?",
        stage: "Purchase",
        owner: "Purchasing staff",
        check: "Which details should match the purchase order?",
        record: "Purchase order",
        status: "Approved",
      },
      {
        title: "Each lot gets a record",
        text: "Staff scan the barcode or QR code, then record the lot, serial number and expiry date.",
        next: "What if it expires soon?",
        stage: "Inspection",
        owner: "Receiving staff",
        check: "Do the lot, serial number and expiry date match the delivery?",
        record: "Receiving inspection",
        status: "Approved",
      },
      {
        title: "One lot is close to expiry",
        text: "The reviewer puts it on hold so the warehouse team knows to pick another lot.",
        next: "Which lot ships?",
        stage: "Hold",
        owner: "Quality reviewer",
        check: "Which units should the warehouse set aside?",
        record: "Stock hold",
        status: "Needs revision",
      },
      {
        title: "The delivery record names the lot",
        text: "When the clinic calls, you can trace the lot back to its inspection and supplier.",
        stage: "Dispatch",
        owner: "Dispatch staff",
        check: "Which cleared lot did the team send to the clinic?",
        record: "Delivery record",
        status: "Approved",
      },
    ],
    summary: "Trace a clinic’s delivery back to the lot and supplier.",
    story: [
      "A clinic calls about a batch of supplies. Is any of that lot still in your warehouse?",
      "I linked each lot to its inspection and sales order. Open the delivery record to check what shipped and what’s still on the shelf.",
    ],
    features: ["Supplier and product records", "Receiving inspections", "Lot, serial and expiry tracking", "Barcode and QR scanning", "Quotes, orders and picking", "Dispatch, billing and collections"],
    stack: ["Next.js", "React", "TypeScript", "Go", "Chi", "PostgreSQL", "GORM"],
    disclosure: "The preview simulates some staff roles and the QuickBooks export queue. I make no claim of medical certification.",
  },
  {
    id: "auto-repair",
    name: "Auto repair",
    industry: "Auto repair",
    demoAction: "Review a repair estimate",
    question: "Who approved the extra repair?",
    chapters: [
      {
        title: "The owner describes the problem",
        text: "The advisor notes the mileage and the car’s condition. The technician can see what the owner reported.",
        next: "What needs fixing?",
        stage: "Intake",
        owner: "Service advisor",
        check: "What did the owner report when they brought the car in?",
        record: "Intake checklist",
        status: "Approved",
      },
      {
        title: "The owner agrees to a price",
        text: "The technician lists the repairs and parts. The owner reviews the estimate before work starts.",
        next: "What if the job changes?",
        stage: "Estimate",
        owner: "Technician",
        check: "Which repairs did the owner approve at this price?",
        record: "Repair estimate",
        status: "Approved",
      },
      {
        title: "A suspension part needs replacing",
        text: "The advisor quotes the extra cost. The mechanic waits for the owner’s approval before fitting the part.",
        next: "What happens at pickup?",
        stage: "Extra work",
        owner: "Vehicle owner",
        check: "Does the owner agree to the extra cost?",
        record: "Additional work",
        status: "Pending review",
      },
      {
        title: "The owner’s approval is on file",
        text: "The advisor can show when the owner agreed. Staff issue a gate pass after payment and a road test.",
        stage: "Pickup",
        owner: "Cashier",
        check: "Did the car pass the road test, and has the owner paid?",
        record: "Vehicle release",
        status: "Approved",
      },
    ],
    summary: "Find the price the owner approved for an extra repair.",
    story: [
      "The owner agreed to a new part over the phone. At pickup, the cashier needs to explain why the bill went up.",
      "I added a separate approval for extra work. Your advisor can show the part, the price and when the owner agreed.",
    ],
    features: ["Vehicle intake and inspections", "Estimates and additional work", "Technician assignments and work orders", "Parts and supplier costs", "Quality checks, collections and release history"],
    stack: ["Next.js", "React", "TypeScript", "Go", "PostgreSQL", "sqlc"],
    disclosure: "I documented a working local app. I haven’t verified public hosting, external file storage or production sign-in.",
  },
  {
    id: "construction",
    name: "Construction",
    industry: "Construction",
    demoAction: "Check a project budget",
    question: "What can the crew bill for?",
    chapters: [
      {
        title: "Each part of the job has a budget",
        text: "The estimator and manager split the signed quote into work packages to track purchases.",
        next: "How much is done?",
        stage: "Budget",
        owner: "Project manager",
        check: "How much did you budget for this work package?",
        record: "Project budget",
        status: "Approved",
      },
      {
        title: "The crew reaches a milestone",
        text: "The engineer records the finished work. Your manager checks it against material purchases.",
        next: "What if the plan changes?",
        stage: "Progress",
        owner: "Site engineer",
        check: "What shows that the crew reached this milestone?",
        record: "Progress report",
        status: "Approved",
      },
      {
        title: "The client asks for extra work",
        text: "The team prices the change. A reviewer checks the variation order before it goes into the budget.",
        next: "How much is due?",
        stage: "Changes",
        owner: "Project reviewer",
        check: "What did the client add, and what will it cost?",
        record: "Variation order",
        status: "Pending review",
      },
      {
        title: "Bill for the approved work",
        text: "Accounting lists the approved work on the claim. You can see what’s due now and what the client holds back.",
        stage: "Claim",
        owner: "Project accountant",
        check: "How much is due now, and how much will the client hold back?",
        record: "Progress claim",
        status: "Approved",
      },
    ],
    summary: "See what you can bill now and what the client holds back.",
    story: [
      "Materials cost more than you expected. Did the price go up, or did the client ask for more work?",
      "I grouped purchases and approved changes by work package. You can compare costs with the budget and see what’s left to bill.",
    ],
    features: ["Estimates, contracts and work packages", "Purchasing and material inventory", "Progress evidence and variation orders", "Claims, retention and collections", "Payables, disbursements and project margins"],
    stack: ["Next.js", "React", "TypeScript", "Go", "Chi", "PostgreSQL", "sqlc", "OpenAPI"],
    disclosure: "You can view dashboards and records. Editing, approvals, payments, uploads and QuickBooks exports are incomplete in this preview.",
  },
];

export const educationalDemo = {
  id: "iron-district",
  name: "Iron District",
  industry: "Classroom project",
  demoAction: "Browse training gear",
  summary: "Change the quantities in a sample cart and check the total.",
  story: [
    "I built this storefront for a college Information Systems class at no charge. You can filter the equipment and add items to your cart.",
    "You can install it on a phone or desktop. Cloudflare runs the store and catalog without a dedicated virtual machine.",
  ],
  features: ["Product specifications", "Cart quantities and order summary", "Progressive web app manifest"],
  stack: ["TypeScript", "Cloudflare Workers", "Cloudflare D1 / Edge Storage"],
  disclosure: "The store takes no real orders or payments.",
  demo: {
    label: "Educational storefront demo",
    url: "https://irondistrict.delegateops.business",
  },
};
