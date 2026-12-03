# clinic-demo-ui

Angular front end for the clinic visit-entry demo. Synthetic code for a Databricks demo; no real data.

## What it does

Front desk staff enter a patient visit (patient, visit type, insurance plan) and submit it to the visits API.

## Layout

| Path | Purpose |
|------|---------|
| `src/app/visit-form/visit-form.component.ts` | The visit entry form |
| `src/app/visit-form/visit-form.component.html` | Form template |
| `src/app/visit-form/visit.service.ts` | Sends the form to `POST /api/visits` |
| `CHANGELOG.md` | Release notes |

## Related repos

- API: `clinic-demo-api` (Java, receives `POST /api/visits`)
- ETL: `clinic-demo-etl` (Spark, loads the warehouse)
