# Architecture and design decisions

```text
Browser -> Next.js App Router -> Express REST API -> PostgreSQL (target system of record)
                                      |                 Redis (cache / jobs)
                                      +-> FastAPI analytics / finance calculations
```

**Ownership:** Express owns business commands and transaction lifecycle. PostgreSQL owns persistent business records. FastAPI owns bounded calculations and reporting transformations, not master data. Redis is optional cache/job broker, never source of truth. Next.js is presentation only.

**Workflow consistency:** A production goods receipt should run in one DB transaction: lock PO lines, validate remaining quantities, insert receipt, write stock ledger movements and append audit event. A unique idempotency key makes retries safe. Invoice payment should lock the invoice, validate outstanding balance, insert payment and update paid_total atomically. Demo workflows approximate this in memory and reset on restart.

**Authorization:** UI role selector demonstrates module visibility only. Production authorization must be enforced in Express using verified session/JWT identity, organization/branch scope, department, warehouse and approval limits. Never trust a browser-supplied role header.

**Failure handling:** API errors use `{error:{code,message,requestId}}`; validation 400, missing resource 404, business conflict 409. Request IDs are attached to responses. Production logs must redact secrets and PII.

**Trade-off:** Memory-backed API is fast to run for assessment recording. `database/schema.sql` is the proposed PostgreSQL persistence model; compose provisions DB and Redis but demo API does not yet persist to them.
