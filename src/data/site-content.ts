/** Change the date when a page's content, links or structured data change. */
export const site = {
  title: "Delegate Ops | Custom websites and web apps",
  description: "Delegate Ops builds custom websites and web apps for businesses worldwide. See how teams track shipment costs, supply lots, repair approvals and construction bills.",
  updated: "2027-01-03",
};

export const opening = {
  headline: "See where every job stands.",
  text: "I build custom web apps that keep the budget, the approval and the receipts on one record.",
  action: "Follow a sample job",
};

export const projectIntro = [
  "I built these four apps through one client in July and August 2026.",
  "Open a project to see what the team needed and what I built. You can try three of them with sample records: logistics, medical supplies and auto repair.",
];

export const services = [
  ["Find out where work stalls", "Show me the last request that took too long. Who was waiting, and what did they need to move ahead?"],
  ["Make approvals clear", "When a mechanic adds a repair, the owner sees what changed and can approve the new price."],
  ["Use the details you already have", "I can set up reminders and have the app fill in the gate pass from the car’s intake record."],
  ["Keep the app running", "If you choose ongoing maintenance, I monitor the app, install updates and test restores from your backups."],
  ["Fix it or switch?", "I can troubleshoot your setup remotely. We’ll compare the options and plan the move if you decide to switch."],
];

export const processIntro = [
  "You decide who can enter an expense and who can approve it. I set up the permissions and test them with your team.",
  "After handover, I can look after your Linux containers, PostgreSQL databases, files and backups. Support is optional. We agree separately on new features and integrations.",
];

export const phases = [
  "Walk me through one transaction. I usually meet with four to nine people who do the work.",
  "We decide who approves costs, what to do with exceptions and what each report should show.",
  "Your staff check the proposed forms and screens against the way they work.",
  "I build the screens and database, then set up your rules and permissions.",
  "We check the calculations together and try requests the system should accept or reject.",
  "I set up hosting and backups and give you the software and instructions.",
  "If you want support after handover, we agree on what I’ll maintain.",
];

/** The seven steps in three parts, each with its own model. */
export const phaseGroups = [
  { title: "Map the work", model: "mapping", from: 1, to: 2 },
  { title: "Build it and try it", model: "trying", from: 3, to: 5 },
  { title: "Hand it over", model: "handover", from: 6, to: 7 },
];

export const practices = [
  ["Govern", "Agree on who sets access rules and who maintains the application."],
  ["Identify", "List the containers, databases, file storage, domains and outside services your app relies on."],
  ["Protect", "Limit access by role, use TLS, keep credentials separate and encrypt offsite backups."],
  ["Detect", "Check whether the app is online. Review errors and changes to business records."],
  ["Respond", "Isolate the affected service, preserve the logs and tell you what happened."],
  ["Recover", "Schedule backups and test the steps for restoring records and attachments."],
];

export const maintenanceIntro = "I plan maintenance around the six functions in the NIST CSF 2.0 Small Business Quick-Start Guide (SP 1300). Following the guide doesn’t certify the app or replace an independent audit.";

export const backgroundUrl = "https://onekarlo.com";
export const linkedInUrl = "https://www.linkedin.com/in/juan-karlo-de-guzman-51b79517/";
export const about = [
  "I’m Juan Karlo de Guzman, founder and product engineer. I started Delegate Ops in the Philippines in December 2024. I work with businesses worldwide.",
  "You’ll work directly with me. Show me how your team handles a job today. I’ll write the software and answer your questions after handover.",
  "I use AI tools for research, planning and code review. I’m responsible for the business rules, data access, testing and deployment.",
];

export const inquiry = [
  "Did a missing receipt hold up an invoice? Tell me about the last time work stalled and who was waiting. A few lines are enough.",
  "I read every inquiry. My availability depends on the project. Please leave out passwords and private records.",
];
