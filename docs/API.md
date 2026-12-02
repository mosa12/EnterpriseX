# REST API
Base URL: `http://localhost:4000/api/v1`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Liveness |
| GET | `/me` | Demo identity |
| GET | `/{module}?q=` | List/search records |
| POST | `/{module}` | Create demo record |
| POST | `/workflows/approve` | Approve request |
| POST | `/workflows/reject` | Reject request |
| POST | `/workflows/receive` | Receive PO and add demo stock |
| POST | `/workflows/confirm` | Confirm sales order |
| POST | `/workflows/pay` | Mark invoice paid |
| POST | `/payments/record` | Record partial/full payment |
| GET | `/reports/summary` | Consolidated KPIs |

Example: `curl http://localhost:4000/api/v1/health`

Create vendor: `curl -X POST http://localhost:4000/api/v1/vendors -H 'content-type: application/json' -d '{"name":"Contoso Supplies","email":"hello@contoso.example"}'`

Errors: `{"error":{"code":"VALIDATION_ERROR","message":"Provide a valid name and values"}}`. Demo records are in-memory only.
