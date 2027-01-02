export interface Chapter {
  stage: string;
  owner: string;
  check: string;
  title: string;
  text: string;
  next?: string;
  record: string;
  status: "Approved" | "Pending review" | "Needs revision";
  /** Sample figures for the example record. The last one is the line that matters. */
  figures: [label: string, value: string][];
  /** One decision the visitor can try. It changes the figures on the page and nothing else. */
  decision?: { action: string; figures: [label: string, value: string][]; result: string };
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
  /** The project's own page, for search results and links. */
  page: { heading: string; description: string; picture: string };
}

export const commercialSystems: Project[] = [
  {
    id: "logistics",
    page: {
      heading: "Shipment cost app for a logistics company",
      description: "How I built an app that keeps each trip’s budget, approval, receipts and unpaid balance on one record. Follow a sample shipment in the live demo.",
      picture: "Scale model of a crane that lifts a green container above a truck.",
    },
    name: "Logistics",
    industry: "Logistics",
    demoAction: "Follow a sample shipment",
    question: ["What did that", "shipment cost?"],
    chapters: [
      {
        title: "Cash for the trip",
        text: "Your coordinator estimates port fees and transport costs. That’s how much cash they request for the trip.",
        next: "Who approves it?",
        stage: "Budget",
        owner: "Operations coordinator",
        check: "How much cash does the team need for this trip?",
        record: "Shipment budget",
        status: "Approved",
        figures: [["Port and handling", "₱18,600"], ["Trucking", "₱17,500"], ["Fuel and tolls", "₱6,500"], ["Cash requested", "₱42,600"]],
      },
      {
        title: "Will the rate cover the trip?",
        text: "Your manager checks the trip budget against the client’s rate. After approval, finance records the advance.",
        next: "What did we spend?",
        stage: "Approval",
        owner: "Manager",
        check: "Does the client’s rate cover the estimated costs?",
        record: "Cash release",
        status: "Approved",
        figures: [["Client’s rate", "₱59,000"], ["Trip budget", "₱42,600"], ["Left for the business", "₱16,400"]],
      },
      {
        title: "Do the receipts add up?",
        text: "Finance checks the receipts against the advance. If the totals differ, the team looks for the expense that explains the gap.",
        next: "What’s the margin?",
        stage: "Receipts",
        owner: "Finance staff",
        check: "How much of the advance still needs a receipt?",
        record: "Expense reconciliation",
        status: "Pending review",
        figures: [["Cash released", "₱42,600"], ["Receipts so far", "₱40,100"], ["Still to account for", "₱2,500"]],
        decision: {
          action: "Add the missing receipt",
          figures: [["Cash released", "₱42,600"], ["Receipts so far", "₱42,600"], ["Still to account for", "₱0"]],
          result: "Every peso has a receipt.",
        },
      },
      {
        title: "What’s left after costs?",
        text: "Deduct the trip costs from revenue to find the margin. Billing applies credits and payments to the client’s balance.",
        stage: "Billing",
        owner: "Billing staff",
        check: "After credits and payments, how much does the client owe?",
        record: "Statement of account",
        status: "Approved",
        figures: [["Billed", "₱59,000"], ["Credits and payments", "₱30,500"], ["Client still owes", "₱28,500"]],
      },
    ],
    summary: "Check a shipment’s costs, margin and unpaid balance.",
    story: [
      "A port receipt turns up days later. Which trip was it for? The budget’s in a spreadsheet and the approval is buried in a chat.",
      "I put the advance, approvals and receipts on the shipment record. You can check the cost and see how much the client has paid.",
      "We set aside a month. Staff tested the prototype in week one and checked the fixes in week two. I handed it over in about two weeks.",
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
    page: {
      heading: "Lot and expiry tracking for a medical supplier",
      description: "How I built an app that traces a clinic’s delivery back to its lot, inspection and supplier. Find stock that expires soon in the live demo.",
      picture: "Scale model of warehouse shelves, a forklift with a green box and a dispatch desk.",
    },
    name: "Medical supplies",
    industry: "Medical supplies",
    demoAction: "Find stock that expires soon",
    question: ["Which lot went", "to the clinic?"],
    chapters: [
      {
        title: "What did you order?",
        text: "The boxes arrive at the warehouse. Staff check each item against the purchase order before they scan it.",
        next: "What gets scanned?",
        stage: "Purchase",
        owner: "Purchasing staff",
        check: "Which details should match the purchase order?",
        record: "Purchase order",
        status: "Approved",
        figures: [["Syringes, 5 mL", "60 packs"], ["Gauze pads", "120 packs"], ["Exam gloves", "180 boxes"]],
      },
      {
        title: "Scan the delivery",
        text: "Receiving staff scan a barcode or QR code, then record the lot number, serial number and expiry date.",
        next: "What if it expires soon?",
        stage: "Inspection",
        owner: "Receiving staff",
        check: "Do the lot, serial number and expiry date match the delivery?",
        record: "Receiving inspection",
        status: "Approved",
        figures: [["Received", "180 of 180 boxes"], ["Expiry date", "March 2029"], ["Lot number", "GL-2207"]],
      },
      {
        title: "One lot expires soon",
        text: "The quality reviewer puts that lot on hold. The warehouse team picks another for the clinic.",
        next: "Which lot ships?",
        stage: "Hold",
        owner: "Quality reviewer",
        check: "Which units should the warehouse set aside?",
        record: "Stock hold",
        status: "Needs revision",
        figures: [["Lot on hold", "GL-2114"], ["Expires", "February 2027"], ["Set aside", "36 boxes"], ["Lot for the clinic", "Not picked"]],
        decision: {
          action: "Pick another lot",
          figures: [["Lot on hold", "GL-2114"], ["Expires", "February 2027"], ["Set aside", "36 boxes"], ["Lot for the clinic", "GL-2207"]],
          result: "Lot GL-2207 can go to the clinic.",
        },
      },
      {
        title: "The clinic calls",
        text: "Dispatch recorded the lot that shipped. You can trace it back to the inspection and the supplier while you’re on the phone.",
        stage: "Dispatch",
        owner: "Dispatch staff",
        check: "Which cleared lot did the team send to the clinic?",
        record: "Delivery record",
        status: "Approved",
        figures: [["Quantity", "24 boxes"], ["Expiry date", "March 2029"], ["Lot shipped", "GL-2207"]],
      },
    ],
    summary: "Trace a clinic’s delivery back to the lot and supplier.",
    story: [
      "The clinic has the lot number. How many units from that lot are still on your shelves?",
      "I linked each lot to its inspection and sales order. The delivery record shows which units shipped and which stayed behind.",
    ],
    features: ["Supplier and product records", "Receiving inspections", "Lot, serial and expiry tracking", "Barcode and QR scanning", "Quotes, orders and picking", "Dispatch, billing and collections"],
    stack: ["Next.js", "React", "TypeScript", "Go", "Chi", "PostgreSQL", "GORM"],
    disclosure: "All records are made up. Every visitor sees your changes, so leave out real names and details. You can switch between staff roles. The QuickBooks list doesn’t connect to QuickBooks. I make no claim of medical certification.",
    demo: {
      label: "Shared demo, no password",
      url: "https://accustandard.delegateops.business/?view=inventory",
    },
  },
  {
    id: "auto-repair",
    page: {
      heading: "Repair approval app for an auto shop",
      description: "How I built an app that shows who approved an extra car repair, when they agreed and what it cost. Review a repair estimate in the live demo.",
      picture: "Scale model of a green car on a lift beside two people and a tool chest.",
    },
    name: "Auto repair",
    industry: "Auto repair",
    demoAction: "Review a repair estimate",
    question: ["Who approved", "the extra repair?"],
    chapters: [
      {
        title: "What brought the car in?",
        text: "The advisor records the owner’s concern, the mileage and the car’s condition so the technician knows where to start.",
        next: "What needs fixing?",
        stage: "Intake",
        owner: "Service advisor",
        check: "What did the owner report when they brought the car in?",
        record: "Intake checklist",
        status: "Approved",
        figures: [["Mileage", "68,420 km"], ["Condition", "Scratch on rear door"], ["Concern", "Knocking in front"]],
      },
      {
        title: "Agree on the estimate",
        text: "The technician lists the repairs and parts. The owner approves the price before work begins.",
        next: "What if the job changes?",
        stage: "Estimate",
        owner: "Technician",
        check: "Which repairs did the owner approve at this price?",
        record: "Repair estimate",
        status: "Approved",
        figures: [["Brake pads", "₱3,200"], ["Oil and filter", "₱2,400"], ["Labor", "₱1,800"], ["Agreed price", "₱7,400"]],
      },
      {
        title: "An extra repair",
        text: "The mechanic finds a suspension part that needs replacing. The advisor quotes the extra cost and waits for the owner’s approval.",
        next: "What happens at pickup?",
        stage: "Extra work",
        owner: "Vehicle owner",
        check: "Does the owner agree to the extra cost?",
        record: "Additional work",
        status: "Pending review",
        figures: [["Suspension arm", "₱4,600"], ["Labor", "₱1,500"], ["New total", "₱13,500"], ["Owner’s answer", "Waiting"]],
        decision: {
          action: "Approve the extra repair",
          figures: [["Suspension arm", "₱4,600"], ["Labor", "₱1,500"], ["New total", "₱13,500"], ["Owner’s answer", "Approved"]],
          result: "The mechanic can fit the part.",
        },
      },
      {
        title: "Why is the bill higher?",
        text: "The cashier can show the owner when they approved the extra part. After the road test and payment, staff issue a gate pass.",
        stage: "Pickup",
        owner: "Cashier",
        check: "Did the car pass the road test, and has the owner paid?",
        record: "Vehicle release",
        status: "Approved",
        figures: [["First estimate", "₱7,400"], ["Approved extra work", "₱6,100"], ["Road test", "Passed"], ["Paid", "₱13,500"]],
      },
    ],
    summary: "Find the price the owner approved for an extra repair.",
    story: [
      "The owner agreed to a new part over the phone. At pickup, how does the cashier explain the difference between the estimate and the bill?",
      "I added a separate approval for extra work. The cashier can show the part, the price and when the owner agreed.",
    ],
    features: ["Vehicle intake and inspections", "Estimates and additional work", "Technician assignments and work orders", "Parts and supplier costs", "Quality checks, collections and release history"],
    stack: ["Next.js", "React", "TypeScript", "Go", "PostgreSQL", "sqlc"],
    disclosure: "Customers, cars and amounts are made up. Every visitor sees your changes, so leave out real names and details. The sample data resets an hour after the last change. I haven’t verified external file storage or production sign-in.",
    demo: {
      label: "Shared demo, no password",
      url: "https://lemans.delegateops.business",
    },
  },
  {
    id: "construction",
    page: {
      heading: "Progress billing app for a construction company",
      description: "How I built an app that compares finished work with the budget and shows what the client owes now. Follow the sample records for one project.",
      picture: "Scale model of a crane that lowers green beams onto an unfinished building.",
    },
    name: "Construction",
    industry: "Construction",
    demoAction: "Check a project budget",
    question: ["What can", "the crew bill for?"],
    chapters: [
      {
        title: "Where does each cost go?",
        text: "The estimator and project manager split the signed quote into work packages. Each has a budget for purchases.",
        next: "How much is done?",
        stage: "Budget",
        owner: "Project manager",
        check: "How much did you budget for this work package?",
        record: "Project budget",
        status: "Approved",
        figures: [["Foundations", "₱820,000"], ["Structure", "₱1,450,000"], ["Finishes", "₱930,000"], ["Total budget", "₱3,200,000"]],
      },
      {
        title: "Check the work on site",
        text: "The site engineer records what the crew finished. The project manager checks that progress against material purchases.",
        next: "What if the plan changes?",
        stage: "Progress",
        owner: "Site engineer",
        check: "What shows that the crew reached this milestone?",
        record: "Progress report",
        status: "Approved",
        figures: [["Milestone", "Third floor slab"], ["Site photos", "12"], ["Work finished", "65%"]],
      },
      {
        title: "The client changes the plan",
        text: "The team prices the extra work and submits a variation order for review before changing the budget.",
        next: "How much is due?",
        stage: "Changes",
        owner: "Project reviewer",
        check: "What did the client add, and what will it cost?",
        record: "Variation order",
        status: "Pending review",
        figures: [["Extra walls", "₱148,000"], ["Days added", "6"], ["Client’s answer", "Waiting"]],
        decision: {
          action: "Approve the change",
          figures: [["Extra walls", "₱148,000"], ["Days added", "6"], ["Client’s answer", "Approved"]],
          result: "The crew can build the extra walls.",
        },
      },
      {
        title: "What the client owes now",
        text: "The accountant lists approved work on the claim. It shows the amount due now and what the client will hold back.",
        stage: "Claim",
        owner: "Project accountant",
        check: "How much is due now, and how much will the client hold back?",
        record: "Progress claim",
        status: "Approved",
        figures: [["Approved work", "₱640,000"], ["Held back, 10%", "₱64,000"], ["Due now", "₱576,000"]],
      },
    ],
    summary: "Separate what’s due now from what the client holds back.",
    story: [
      "Materials cost more than you budgeted. Did the price go up, or did the client add work?",
      "I grouped purchases and approved changes by work package. Open one to check the extra cost before you bill the client.",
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
  summary: "See how a change in quantity affects the cart total.",
  story: [
    "I built this shop at no charge for a college Information Systems class. Add some gear, change the quantity and watch the total update.",
    "You can install it on a phone or desktop. Cloudflare hosts the shop and catalog without a dedicated virtual machine.",
  ],
  features: ["Product specifications", "Cart quantities and order summary", "Progressive web app manifest"],
  stack: ["TypeScript", "Cloudflare Workers", "Cloudflare D1 / Edge Storage"],
  disclosure: "The store takes no real orders or payments.",
  demo: {
    label: "Educational storefront demo",
    url: "https://irondistrict.delegateops.business",
  },
};
