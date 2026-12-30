# Delegate Ops Business Support Services

Juan Karlo de Guzman founded Delegate Ops in the Philippines in December 2024. As Founder and Product Engineer, he worked with staff who requested purchases, approved expenses and prepared bills. He wrote the applications and managed their servers.

This profile covers work through August 2026.

## Four applications for four companies

In July and August 2026, Juan Karlo built four applications under **one client relationship**. Bridge Consulting Inc. handled contracting. Bridge PH reviewed the accounting workflows.

### PIMASCOR

PIMASCOR keeps each trip’s budget, approval, cash release and receipts with the shipment. Finance can check the margin even when receipts arrive days later.

Staff settle advances, prepare statements and allocate payments. The shipment history includes credit memos and supporting files.

Planning through handover took about two weeks against a one-month schedule for this project. The [synthetic demo workspace](https://pimascor.delegateops.business) uses separate credentials and simulates email delivery.

**Technology** · React, TypeScript, Vite, Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Cloudflare R2 and Docker Compose.

### Accustandard

A distributor needs to know which lot reached a clinic. Staff scan barcodes or QR codes at receiving and record the lot, serial number and expiry date. They can trace a delivery back through the sales order, inspection and supplier purchase order. The system also handles quotations, stock adjustments and collections.

Some screens simulate staff roles. The QuickBooks export queue is a simulation. The case study makes no claim of medical certification.

**Technology** · Next.js, React, TypeScript, Go, Chi, PostgreSQL and GORM.

### Le Mans Service Plus

The owner approves extra work before the mechanic fits a part. The job history shows who inspected the car, which technician worked on it and what the parts cost. Staff record quality checks, billing and release.

The case study describes a working local application. It does not establish that public routing, external file storage or production authentication were live.

**Technology** · Next.js, React, TypeScript, Go, PostgreSQL and `sqlc`.

### Padang ERP Lite

A project manager can compare purchases and completed work with the original estimate for each work package. The records cover contracts, changes in scope, progress claims, retention, payables and project margin.

The preview shows dashboards and read-only registers. Editing, approvals, payment posting, uploads and QuickBooks exports remain incomplete in the preview.

**Technology** · Next.js, React, TypeScript, Go, Chi, PostgreSQL, `sqlc` and OpenAPI.

## Classroom project

Juan Karlo built [Iron District](https://irondistrict.delegateops.business) free of charge for a college Information Systems class, separately from the Bridge engagement. This educational storefront demo lets students browse fitness equipment and try a cart in an installable web app hosted on Cloudflare. It takes no real orders or payments.

## How the work proceeded

1. Juan Karlo followed a transaction with the people who handled it, typically four to nine regular users.
2. He documented responsibilities, approvals, exceptions and reporting needs. This gave staff a written procedure to check against their own practice.
3. Staff reviewed the proposed screens and forms for their roles.
4. He built the database, permissions, application logic, APIs and web interface. Repeated tasks included reminders, document generation and status updates.
5. Client reviewers checked calculations, access rights and what happened when a request failed.
6. He set up hosting, storage, domains and backups, then handed over the application and user instructions.
7. Under a maintenance agreement, he monitored the application, installed updates, tested recovery and handled support. The client decided who could approve transactions and reviewed the records.

Managed services covered Linux containers, PostgreSQL and Cloudflare R2 or S3-compatible storage. Consulting also covered software selection, architecture, deployment planning, digital workspaces and remote support.
