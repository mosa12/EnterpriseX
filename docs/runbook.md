# Operations and incident runbook

## Health
- Express: `GET /api/v1/health`
- Analytics: `GET /health`
- PostgreSQL: `pg_isready`
- Redis: `redis-cli ping`

## Incident simulations
1. **Duplicate invoice posting:** repeat `POST /invoices/{id}/post`; expected `409`. Inspect journals by reference. In production the journal reference unique constraint is the final guard.
2. **Insufficient stock:** attempt to fulfil a sales order with quantity greater than on-hand. Expected `409`, with no stock mutation.
3. **Unapproved receipt:** receive a pending PO. Expected `409`.
4. **Journal imbalance:** call FastAPI `/finance/validate-journal` with unequal totals. Expected `422`.
5. **Analytics unavailable:** stop analytics container. Reports endpoint returns deterministic fallback metrics and a note.

## Recovery principles
- Capture request ID, event/document reference and timestamp.
- Inspect audit events and authoritative rows before changing data.
- Prefer forward repair or compensating entries; never silently edit posted ledger history.
- Add a regression test before closing the incident.
- Restore database backups to an isolated environment and validate row counts / ledger balances before production restore.
