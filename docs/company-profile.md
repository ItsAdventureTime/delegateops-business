# Delegate Ops Business Support Services

Delegate Ops builds custom websites and web apps and welcomes inquiries from businesses worldwide.

Juan Karlo de Guzman founded Delegate Ops in the Philippines in December 2024. As Founder and Product Engineer, he worked directly with the people who requested purchases, approved expenses and prepared bills. He wrote the software and managed the servers.

This profile covers work through August 2026. The demo links were checked in January 2027.

## Four applications for four companies

In July and August 2026, Juan Karlo built four applications under **one client relationship**.

### Logistics

Logistics keeps each trip’s budget, approval, cash release and receipts with the shipment. Finance can check the margin even when receipts arrive days later.

Staff settle advances, prepare statements and allocate payments. The shipment history includes credit memos and supporting files.

The project schedule allowed a month. Staff tried the prototype in the first week and reviewed fixes in the second. Planning through handover took about two weeks.

[Follow a sample shipment](https://pimascor.delegateops.business). The demo uses separate sign-in details and sample records. It simulates email delivery.

**Technology** · React, TypeScript, Vite, Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Cloudflare R2 and Docker Compose.

### Medical supplies

When a clinic asks about a batch, staff can trace the delivery back to the sales order, inspection and supplier purchase order.

At receiving, staff scan barcodes or QR codes and record the lot, serial number and expiry date. They also use the app for quotes, stock adjustments and collections.

[Find stock that expires soon](https://accustandard.delegateops.business/?view=inventory). The demo needs no password and uses made-up records. Visitors can switch between staff roles, and everyone sees the changes. Its QuickBooks list doesn’t connect to QuickBooks. The case study makes no claim of medical certification.

**Technology** · Next.js, React, TypeScript, Go, Chi, PostgreSQL and GORM.

### Auto repair

The owner approves extra work before the mechanic fits a part. At pickup, the advisor can show when the owner agreed to the price.

The job history shows who inspected the car, which technician worked on it and what the parts cost. Staff record quality checks, billing and release.

[Review a repair estimate](https://lemans.delegateops.business). The demo needs no password. Customers, cars and amounts are made up, and everyone sees the changes. The sample data resets an hour after the last change. External file storage and production sign-in remain unverified.

**Technology** · Next.js, React, TypeScript, Go, PostgreSQL and `sqlc`.

### Construction

A project manager can compare purchases and completed work with the original estimate for each work package. The progress claim shows how much the client owes now and how much they hold back as retention.

The records also cover contracts, changes in scope, payables and project margin.

The preview shows dashboards and read-only registers. Editing, approvals, payment posting, uploads and QuickBooks exports remain incomplete in the preview.

**Technology** · Next.js, React, TypeScript, Go, Chi, PostgreSQL, `sqlc` and OpenAPI.

## Classroom project

Juan Karlo built Iron District free of charge for a college Information Systems class, separately from the commercial projects.

[Browse training gear](https://irondistrict.delegateops.business), change quantities and review a sample order. Cloudflare hosts the installable storefront. It takes no real orders or payments.

## How the work proceeded

1. Juan Karlo followed a transaction with the people who handled it, typically four to nine regular users.
2. He documented responsibilities, approvals, exceptions and reporting needs. This gave staff a written procedure to check against their own practice.
3. Staff reviewed the proposed screens and forms for their roles.
4. He built the database, permissions, application logic, APIs and web interface. Repeated tasks included reminders, document generation and status updates.
5. Client reviewers checked calculations, access rights and what happened when a request failed.
6. He set up hosting, storage, domains and backups, then handed over the application and user instructions.
7. Under a maintenance agreement, he monitored the application, installed updates, tested recovery and handled support. The client decided who could approve transactions and reviewed the records.

Managed services covered Linux containers, PostgreSQL and Cloudflare R2 or S3-compatible storage. Consulting also covered software selection, architecture, deployment planning, digital workspaces and remote support.
