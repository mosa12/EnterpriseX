# Simplified ER model

```mermaid
erDiagram
 VENDOR ||--o{ PURCHASE_ORDER : supplies
 PURCHASE_ORDER ||--|{ PURCHASE_ORDER_LINE : contains
 PRODUCT ||--o{ PURCHASE_ORDER_LINE : ordered
 PURCHASE_ORDER ||--o| GOODS_RECEIPT : received_as
 PRODUCT ||--o{ STOCK_MOVEMENT : tracks
 SALES_ORDER ||--o{ INVOICE : billed_by
 INVOICE ||--o{ PAYMENT : settled_by
 JOURNAL_ENTRY ||--|{ JOURNAL_LINE : contains
 ACCOUNT ||--o{ JOURNAL_LINE : posts_to
```

The Prisma schema and SQL migration provide the proposed relational model, including unique keys, foreign keys, checks and query indexes.
