# EnterpriseX — Project Submission Report

**Project:** EnterpriseX — Integrated Finance, Procurement, Inventory & Sales ERP  
**Prepared for:** Orion LMS  
**Version:** 1.0 — Educational demo implementation  
**Date:** 02 December 2026

## 1. Executive summary
EnterpriseX is a modular ERP demonstration that connects procurement, vendors, purchase orders, goods receipt, inventory, sales orders, invoicing, payments, approvals, finance, reporting and audit history. It is designed to demonstrate the core business journey and the architecture expected by the learner handbook.

## 2. Problem statement and objectives
Disconnected business tools create duplicated data, delayed approvals, inaccurate stock balances and weak financial visibility. EnterpriseX demonstrates a shared workflow with explicit state transitions and traceable events. The key objective is to show how a purchase-to-pay and order-to-cash journey can update related modules coherently.

## 3. Technology stack
- Frontend: Next.js App Router, React, TypeScript and Tailwind CSS.
- Core API: Node.js and Express REST API.
- Analytics: Python, FastAPI, Pydantic and pytest.
- Data: PostgreSQL target schema, Prisma model and SQL migration.
- Infrastructure: Docker Compose, Redis service boundary and GitHub Actions.
- API documentation: OpenAPI 3.0, Swagger UI and Postman collection.

## 4. Architecture
The Next.js application is the presentation layer. Express owns authoritative ERP workflow commands and serves versioned REST endpoints. FastAPI is bounded to deterministic finance calculations and reporting. PostgreSQL is the intended system of record; Redis is reserved for caching and background jobs. Mock adapters represent email, vendor and document services without making external calls.

## 5. Modules delivered
1. Executive dashboard and role-aware navigation.
2. Chart of accounts and journal listing.
3. Vendor directory.
4. Purchase order creation and approval.
5. Goods receipt and stock posting.
6. Stock ledger and stock adjustment.
7. Sales order creation and fulfilment.
8. Sales and purchase invoice register.
9. Payment recording.
10. Approval queue and audit trail.
11. Consolidated reporting and CSV export.
12. Integration status, incident diagnostics and workspace settings.

## 6. Purchase-to-pay workflow
A procurement user creates a purchase order with a vendor and valid SKU lines. The order enters Pending approval. An authorized demo role approves it. A warehouse role receives the approved PO. The API validates all lines before updating product quantities, writes stock ledger movements, marks the PO Received and creates a supplier invoice. Finance can post the invoice once and record a payment. Audit events capture key actions.

## 7. Data integrity and security
The demo API validates identifiers, positive quantities, stock availability and allowed state transitions on the server. Duplicate receipt and duplicate invoice posting are rejected. The SQL migration includes foreign keys, uniqueness, check constraints and indexes. Request IDs are propagated in responses and errors. The role header is a demonstration-only mechanism; it is not real authentication.

## 8. Testing
Node's built-in test runner verifies purchase-to-pay success, invalid PO input, receipt-before-approval rejection and duplicate invoice posting rejection. Pytest verifies health, balanced journal acceptance, unbalanced journal rejection and tax calculation. Full Playwright browser testing, load testing, security testing and production database integration are not included in this demo.

## 9. Deployment and operation
Docker Compose starts the frontend, Express API, FastAPI analytics, PostgreSQL and Redis. Health checks are configured for infrastructure dependencies. `.env.example` contains placeholders only. A PostgreSQL backup script and an incident runbook are included. A real deployment still requires HTTPS, secret management, restricted networking, monitoring, restore drills and migration orchestration.

## 10. Assessment mapping
The repository includes artifacts mapped to all 15 assessments: frontend and backend architecture, database model, demo authorization, Python finance processing, reporting, cross-module workflow, mock integrations, Docker infrastructure, governance files, CI, tests, API documentation, deployment notes and incident diagnostics. The mapping document identifies the evidence and limitations.

## 11. Known limitations
- The Express demo uses in-memory data and resets on restart.
- The Prisma schema and SQL migration are design artifacts; the demo API is not connected to PostgreSQL.
- Role switching is not authentication and does not provide tenant/branch-level isolation.
- External email, vendor, document storage and payment integrations are mocked.
- Redis is provisioned but no live queue worker is wired.
- The UI is an assessment demo, not a fully accessible, localized, production-grade ERP.
- Accounting entries are simplified balanced demo entries; tax, accrual, valuation and period-close rules need domain review.

## 12. Conclusion
EnterpriseX demonstrates the core ERP concepts and an end-to-end purchase-to-pay workflow in a runnable modular project. The codebase is structured to support deeper implementation, while this report explicitly distinguishes working demo behavior from production integrations and unfinished hardening. The learner should be prepared to explain these trade-offs during the technical review.
