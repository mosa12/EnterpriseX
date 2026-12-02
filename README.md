# EnterpriseX — Integrated ERP Demo

A presentation-ready ERP assessment demo for finance, procurement, inventory, sales, approvals, reporting and audit.

> **Important demo disclosure:** This is an educational demo, not a production ERP. The Express API uses seeded in-memory data so workflows run immediately. PostgreSQL schema, Redis, Docker, FastAPI, tests, CI and documentation are included as architecture evidence. Do not use for real financial transactions.

## Quick start

Requirements: Node.js 20+, npm, Python 3.10+ (optional), Docker (optional).

### API
```bash
cd apps/api
npm install
npm run dev
```
API: http://localhost:4000/api/v1/health

### Frontend (new terminal)
```bash
cd apps/web
npm install
npm run dev
```
Open http://localhost:3000

### Python analytics service (optional)
```bash
cd services/analytics
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Docs: http://localhost:8000/docs

### Tests
```bash
cd apps/api && npm test
cd ../../services/analytics && pip install -r requirements.txt && pytest
```

### Docker
From project root: `docker compose up --build`. Services: web :3000, API :4000, analytics :8000, PostgreSQL :5432, Redis :6379.

## Demo roles
Use the role selector in the UI: Administrator, Procurement Officer, Warehouse Operator, Sales User, Finance Officer, Department Manager. This demonstrates module visibility only; it is not secure authentication.

## Suggested recording (5–7 minutes)
1. Dashboard KPIs, revenue chart and alerts.
2. Switch roles to demonstrate permission-aware navigation.
3. Create a vendor and purchase order; approve the PO.
4. Receive goods; show inventory quantity changes.
5. Create/confirm a sales order; view invoices.
6. Record a payment; view accounts and journals.
7. Review approvals and audit history.
8. Export a report to CSV.
9. Show API health, FastAPI `/docs`, tests, SQL schema and architecture docs.

## Architecture
- `apps/web`: Next.js App Router, React, TypeScript and Tailwind.
- `apps/api`: Express REST API, validation, workflows, request IDs and audit.
- `services/analytics`: FastAPI/Pydantic finance and reporting service.
- `database`: PostgreSQL target schema and seed SQL.
- `infra`: Dockerfiles and compose.
- `docs`: architecture, API guide, assessment map and recording script.

The API's demo records reset when the API process restarts. The PostgreSQL schema is a target design and is not wired into the in-memory API. External email, storage, payment rails, real JWT authentication and production queue workers are extension points, not live integrations.
