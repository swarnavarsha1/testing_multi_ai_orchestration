# Test Report - Habit Tracker (Local)
Branch: main | Executed: 2026-12-21T19:39:31.171578+05:30
Tested commit: 38f346f177e2b37853060c837e63f5641b931155

## Summary
Total: 9 | ✅ Passed: 3 | ❌ Failed: 4 | ⚠️ Inconclusive: 2

Plan: repository test-plan.md. All nine cases assessed in sequence without retries. TC-07 could not issue its DELETE because TC-03 returned no id. TC-09 could not verify persistence because its setup POST failed; restart and GET were still completed. Plan supplies HTTP requests rather than literal curl commands; actual commands below were launched directly via subprocess, without shell interpretation. JSON fields compared as specified; TC-03 returned no UUID/timestamp to validate. UI behavior is outside this plan and was not tested.
Prerequisites: npm install exited 0 (137 packages added). It reported 6 dependency vulnerabilities: 3 moderate, 3 critical. No dependency changes or fixes applied. npm start verified by health response. TC-09 stopped the owned npm process tree and restarted npm start against the same data file.

## Results

### TEST 1 — TC-01
Status: PASS
Expected: 200 and {"ok":true}
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/health`
Actual (exit 0):
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 11
ETag: W/"b-Ai2R8hgEarLmHKwesT1qcY913ys"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"ok":true}
```

### TEST 2 — TC-02
Status: FAIL
Expected: 200 and habits array
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual (exit 0):
```text
HTTP/1.1 500 Internal Server Error
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 71
ETag: W/"47-ndEFr42NUSxkD/Bp8DcyilII0Xk"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"READ_FAILED","message":"Could not read habits data"}}
```

### TEST 3 — TC-03
Status: FAIL
Expected: 201 and habit with UUID string id, name Drink water, ISO createdAt
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"Drink water\"}"`
Actual (exit 0):
```text
HTTP/1.1 500 Internal Server Error
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 66
ETag: W/"42-l/Ai1eDk970Q+pRA1LPkbARDqPc"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"WRITE_FAILED","message":"Could not save habit"}}
```

### TEST 4 — TC-04
Status: PASS
Expected: 400 and {"error":{"code":"INVALID_NAME","message":"Habit name is required"}}
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"   \"}"`
Actual (exit 0):
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 68
ETag: W/"44-5lDJLXh3eppxFAaHEBqIqZQn07o"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_NAME","message":"Habit name is required"}}
```

### TEST 5 — TC-05
Status: PASS
Expected: 400 and code INVALID_NAME for 121 characters
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\"}`
Actual (exit 0):
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 87
ETag: W/"57-oxJI3V4l0rvijiHGmkiAvzoXdrQ"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_NAME","message":"Habit name must be 120 characters or less"}}
```

### TEST 6 — TC-06
Status: FAIL
Expected: Previously added habit appears
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual (exit 0):
```text
HTTP/1.1 500 Internal Server Error
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 71
ETag: W/"47-ndEFr42NUSxkD/Bp8DcyilII0Xk"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"READ_FAILED","message":"Could not read habits data"}}
```

### TEST 7 — TC-07
Status: INCONCLUSIVE
Expected: 204 with empty body
Command: Not issued: DELETE /api/habits/:id requires the id from TC-03.
Actual: TC-03 returned HTTP 500 and no habit id; this dependency prevents the delete-existing case.

### TEST 8 — TC-08
Status: FAIL
Expected: 404 and {"error":{"code":"NOT_FOUND","message":"Habit not found"}}
Command: `curl.exe -sS -i -X DELETE http://localhost:3000/api/habits/not-existing-id`
Actual (exit 0):
```text
HTTP/1.1 500 Internal Server Error
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 74
ETag: W/"4a-kNWnrJm3u05rwK/OoiseFPpEiWc"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"WRITE_FAILED","message":"Could not update habits data"}}
```

### TEST 9 — TC-09
Status: INCONCLUSIVE
Expected: Added habit still exists after server restart
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"Read 10 pages\"}"`
Actual (exit 0):
```text
HTTP/1.1 500 Internal Server Error
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 66
ETag: W/"42-l/Ai1eDk970Q+pRA1LPkbARDqPc"
Date: Mon, 21 Dec 2026 14:09:30 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"WRITE_FAILED","message":"Could not save habit"}}
```

TC-09 remaining steps: server stopped and restarted against the unchanged data file. No habit had been created, so persistence remains INCONCLUSIVE.

Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual (exit 0):
```text
HTTP/1.1 500 Internal Server Error
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 71
ETag: W/"47-ndEFr42NUSxkD/Bp8DcyilII0Xk"
Date: Mon, 21 Dec 2026 14:10:16 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"READ_FAILED","message":"Could not read habits data"}}
```

## Diagnosis
Critical blockers: 1 (list/add/delete fail on the committed initial data file). The plan does not assign test priorities; this count represents the shared core-functionality blocker.
Read-only diagnostic: first data/habits.json bytes are `efbbbf5b5d0d0a0d` (UTF-8 BOM before []). Calling loadHabits directly throws SyntaxError at the BOM. No app, plan, or data file was modified.

## Startup output
```text
> habit-tracker-local@1.0.0 start
> node src/server.js

Habit Tracker running on http://localhost:3000
```

Persistence restart output:
```text
> habit-tracker-local@1.0.0 start
> node src/server.js

Habit Tracker running on http://localhost:3000
```
