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
  question: [opening: string, emphasis: string];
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
    question: ["What did that", "shipment cost?"],
    chapters: [
      {
        title: "Cash for the trip",
        text: "Your coordinator adds port fees and transport costs to the trip budget, then asks for a cash advance.",
        next: "Who approves it?",
        stage: "Budget",
        owner: "Operations coordinator",
        check: "How much cash does the team need for this trip?",
        record: "Shipment budget",
        status: "Approved",
      },
      {
        title: "Will the rate cover the trip?",
        text: "Your manager compares the estimate with the client’s rate. Once the trip gets the go-ahead, finance records the advance.",
        next: "What did we spend?",
        stage: "Approval",
        owner: "Manager",
        check: "Does the client’s rate cover the estimated costs?",
        record: "Cash release",
        status: "Approved",
      },
      {
        title: "Do the receipts add up?",
        text: "Finance checks the receipts against the advance. If they don’t add up, the team tracks down the difference.",
        next: "What’s the margin?",
        stage: "Receipts",
        owner: "Finance staff",
        check: "How much of the advance still needs a receipt?",
        record: "Expense reconciliation",
        status: "Pending review",
      },
      {
        title: "What the trip earned",
        text: "Subtract the trip costs from revenue to see your margin. Billing applies credits and payments to show what the client owes.",
        stage: "Billing",
        owner: "Billing staff",
        check: "After credits and payments, how much does the client owe?",
        record: "Statement of account",
        status: "Approved",
      },
    ],
    summary: "Check what a shipment earned after port fees and transport.",
    story: [
      "A port receipt turns up days later. Which truck was it for? The budget is in a spreadsheet and the approval is somewhere in a chat.",
      "I put the advance, receipts and payments on the same shipment record. You can see who approved the expense while you check the total.",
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
    question: ["Which lot went", "to the clinic?"],
    chapters: [
      {
        title: "Start with the purchase order",
        text: "Purchasing specifies what to order. When the boxes arrive, the warehouse team checks the contents against the order.",
        next: "What gets scanned?",
        stage: "Purchase",
        owner: "Purchasing staff",
        check: "Which details should match the purchase order?",
        record: "Purchase order",
        status: "Approved",
      },
      {
        title: "Scan the delivery",
        text: "Receiving staff scan the barcode or QR code and record the lot, serial number and expiry date.",
        next: "What if it expires soon?",
        stage: "Inspection",
        owner: "Receiving staff",
        check: "Do the lot, serial number and expiry date match the delivery?",
        record: "Receiving inspection",
        status: "Approved",
      },
      {
        title: "Set one lot aside",
        text: "One lot expires soon. The quality reviewer puts it on hold, so the warehouse team picks another.",
        next: "Which lot ships?",
        stage: "Hold",
        owner: "Quality reviewer",
        check: "Which units should the warehouse set aside?",
        record: "Stock hold",
        status: "Needs revision",
      },
      {
        title: "Check which lot shipped",
        text: "Dispatch records which cleared lot left the warehouse. When the clinic calls, you can trace it back to the inspection and supplier.",
        stage: "Dispatch",
        owner: "Dispatch staff",
        check: "Which cleared lot did the team send to the clinic?",
        record: "Delivery record",
        status: "Approved",
      },
    ],
    summary: "Trace a clinic’s delivery back to the lot and supplier.",
    story: [
      "A clinic calls about a delivery. How much of the same lot is still on your shelves?",
      "I linked the inspection and sales order to each lot. The delivery record shows which units shipped and which stayed in the warehouse.",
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
    question: ["Who approved", "the extra repair?"],
    chapters: [
      {
        title: "What brought the car in?",
        text: "The advisor notes the owner’s concern, the mileage and the car’s condition. The technician can see what to check first.",
        next: "What needs fixing?",
        stage: "Intake",
        owner: "Service advisor",
        check: "What did the owner report when they brought the car in?",
        record: "Intake checklist",
        status: "Approved",
      },
      {
        title: "Agree on the estimate",
        text: "The technician lists the parts and repairs. The owner checks the price and agrees to the work before it starts.",
        next: "What if the job changes?",
        stage: "Estimate",
        owner: "Technician",
        check: "Which repairs did the owner approve at this price?",
        record: "Repair estimate",
        status: "Approved",
      },
      {
        title: "An extra part changes the price",
        text: "A suspension part needs replacing. The advisor quotes the extra cost and the mechanic waits for the owner’s approval.",
        next: "What happens at pickup?",
        stage: "Extra work",
        owner: "Vehicle owner",
        check: "Does the owner agree to the extra cost?",
        record: "Additional work",
        status: "Pending review",
      },
      {
        title: "The cashier can explain the bill",
        text: "The approval record shows when the owner agreed to the extra cost. Staff issue a gate pass after payment and a road test.",
        stage: "Pickup",
        owner: "Cashier",
        check: "Did the car pass the road test, and has the owner paid?",
        record: "Vehicle release",
        status: "Approved",
      },
    ],
    summary: "Find the price the owner approved for an extra repair.",
    story: [
      "The customer approved a new part over the phone. At pickup, the cashier has to explain the higher bill.",
      "I gave extra work its own approval record. It shows the part, the price and when the owner agreed.",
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
    question: ["What can", "the crew bill for?"],
    chapters: [
      {
        title: "Set a budget for each part of the job",
        text: "The estimator and project manager divide the signed quote into work packages. Each purchase goes against a budget.",
        next: "How much is done?",
        stage: "Budget",
        owner: "Project manager",
        check: "How much did you budget for this work package?",
        record: "Project budget",
        status: "Approved",
      },
      {
        title: "Check the work on site",
        text: "The site engineer records what the crew finished. The project manager compares that progress with the materials purchased.",
        next: "What if the plan changes?",
        stage: "Progress",
        owner: "Site engineer",
        check: "What shows that the crew reached this milestone?",
        record: "Progress report",
        status: "Approved",
      },
      {
        title: "Price the extra work",
        text: "The client asks for a change. The team prices it and sends the variation order for review before adjusting the budget.",
        next: "How much is due?",
        stage: "Changes",
        owner: "Project reviewer",
        check: "What did the client add, and what will it cost?",
        record: "Variation order",
        status: "Pending review",
      },
      {
        title: "What the client owes now",
        text: "The accountant lists the approved work on the claim. You can see what’s payable now and how much the client will hold back.",
        stage: "Claim",
        owner: "Project accountant",
        check: "How much is due now, and how much will the client hold back?",
        record: "Progress claim",
        status: "Approved",
      },
    ],
    summary: "See what you can bill now and what the client holds back.",
    story: [
      "Material costs went over budget. Did prices rise, or did the client add work?",
      "I grouped purchases and approved changes by work package. Open one to see where the extra cost came from and what you can bill.",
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
    "I built this shop at no charge for a college Information Systems class. Filter the gear, add a few items and check the cart total.",
    "You can install the shop on a phone or desktop. Cloudflare hosts the store and catalog without a dedicated virtual machine.",
  ],
  features: ["Product specifications", "Cart quantities and order summary", "Progressive web app manifest"],
  stack: ["TypeScript", "Cloudflare Workers", "Cloudflare D1 / Edge Storage"],
  disclosure: "The store takes no real orders or payments.",
  demo: {
    label: "Educational storefront demo",
    url: "https://irondistrict.delegateops.business",
  },
};
