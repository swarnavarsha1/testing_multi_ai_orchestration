# Test Plan - Habit Tracker (Local)

## Scope
Validate local Habit Tracker supports:
1. Add habit
2. List habits
3. Delete habit
4. Persistence across restart

## Environment
- OS: Windows
- Runtime: Node.js
- Install: `npm install`
- Server command: `npm start`
- Base URL: `http://localhost:3000/api`
- Execution order: run API checks on a **fresh clone before `npm test`**

## Test Cases

### TC-01: Health check
- Request: `GET /health`
- Expect: `200` and `{ "ok": true }`

### TC-02: List habits on clean start
- Request: `GET /habits`
- Expect: `200` and `habits` array

### TC-03: Add valid habit
- Request: `POST /habits` body `{ "name": "Drink water" }`
- Expect: `201` and `habit` object with:
  - `id` as string (UUID)
  - `name = "Drink water"`
  - `createdAt` ISO timestamp

### TC-04: Add invalid habit (empty name)
- Request: `POST /habits` body `{ "name": "   " }`
- Expect: `400` and:
  ```json
  { "error": { "code": "INVALID_NAME", "message": "Habit name is required" } }
  ```

### TC-05: Add invalid habit (length > 120)
- Request: `POST /habits` body with 121-char name
- Expect: `400` and code `INVALID_NAME`

### TC-06: List habits after add
- Request: `GET /habits`
- Expect: previously added habit appears in response

### TC-07: Delete existing habit
- Request: `DELETE /habits/:id` (use id from TC-03)
- Expect: `204` no response body

### TC-08: Delete unknown habit
- Request: `DELETE /habits/not-existing-id`
- Expect: `404` and:
  ```json
  { "error": { "code": "NOT_FOUND", "message": "Habit not found" } }
  ```

### TC-09: Persistence check
- Steps:
  1. Add one habit
  2. Restart server
  3. Call `GET /habits`
- Expect: added habit still exists

### TC-10: Malformed JSON request body
- Request: `POST /habits` with `Content-Type: application/json` and invalid body like `{bad`
- Expect: `400` and:
  ```json
  { "error": { "code": "INVALID_JSON", "message": "Request body must be valid JSON" } }
  ```
