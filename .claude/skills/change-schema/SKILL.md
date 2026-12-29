---
name: change-schema
description: "Change the database schema across backend, schemas and frontend: new table, new column, rename, removal, type or nullability change, new relation (foreign key). Use when a task adds, renames, removes or changes a table or column. Not for new WebSocket message types."
---

# change-schema

A schema change touches backend, JSON schemas, test data and frontend, and a missed place fails silently.
The places and rules live elsewhere; this skill says which of them a change needs:

- The new-table checklists: `backend/AGENTS.md` ("A new table needs all of these", steps B1 to B7) and `frontend/AGENTS.md` (steps F1 to F4).
- The migration policy: `backend/db/MIGRATIONS.md`.
- ADR 0004 (accounts and balances) and ADR 0005 (money) in `docs/adr/`.

Not covered: new WebSocket message types (root `AGENTS.md`).

## Steps

1. **Clarify the change:** its kind (table below), the table and columns with types, nullability and keys, and whether it is edited in the administration; ask if unclear.
2. **Find what exists:** `git grep -n -i` for the table, column (snake_case and camelCase) and entity names over `backend/`, `schemas/` and `frontend/src/`.
   Complete a partly done change instead of duplicating it.
3. **Make the change** at the places of its kind, in checklist order.
   If accounts, balances or money columns are involved, read ADR 0004 and 0005 first; removing account or balance data: stop and ask.
4. **Run** `make check` and `make test-integration` from the repository root; re-creating a local development database needs the developer's go.
5. **Report:** what changed where, what already existed, the checks, and a test with two tills (create, edit and delete on one, see it on the other without a reload).

## Places per kind

B and F are the steps of the two checklists.

| Kind | Places |
|---|---|
| New table (also composite-key) | B1 to B7, F1 to F4 |
| New column | B1; in B2 the model field and every SQL statement of the store that lists columns; the result schema of B5; B6 test data; F1 type; F4 if edited |
| New relation (foreign key) | As a new column, plus the `FOREIGN KEY`; in B6 referenced rows first; in F4 a picker for the related item |
| Type or nullability change | B1; B2 (a pointer type for a nullable column, and the store if it scans or converts the value); the result schema of B5 (`null` allowed); B6; F1 and every frontend use of the value without a check |
| Rename (column, table or JSON field) | As a new column for the new name; then `git grep` for the old name everywhere, including `docs/`; a changed JSON field changes the wire format, so backend, schemas and frontend change in one commit |
| Removal (column or table) | The places of the matching new column or table, in reverse; then `git grep` for leftovers |
