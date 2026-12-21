# Test Report - Habit Tracker (Local)
Branch: main | Executed: 2026-12-21T19:44:34.944853+05:30
Tested commit: 129a1f6a570978d97972a98708c4266f10b2120b

## Summary
Total: 10 | ✅ Passed: 10 | ❌ Failed: 0 | ⚠️ Inconclusive: 0

Plan: repository test-plan.md; fresh clone and API cases completed before npm test. All ten API cases executed once in sequence. Plan supplies HTTP requests rather than literal curl commands; actual commands below were launched directly via subprocess, without shell interpretation. JSON fields compared as specified; generated UUID/timestamps validated for TC-03. UI behavior is outside this plan and was not tested.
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
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"ok":true}
```

### TEST 2 — TC-02
Status: PASS
Expected: 200 and habits array
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual (exit 0):
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 13
ETag: W/"d-mtE+yp0j0vFEtka8WBqbOCAojPw"
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[]}
```

### TEST 3 — TC-03
Status: PASS
Expected: 201 and habit with UUID string id, name Drink water, ISO createdAt
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"Drink water\"}"`
Actual (exit 0):
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 115
ETag: W/"73-JGnHa5fTxicCp7jr50t6OkX7eAw"
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"781355c3-1aac-4ae0-b0eb-d0319c9ab13d","name":"Drink water","createdAt":"2026-12-21T14:14:33.261Z"}}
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
Date: Mon, 21 Dec 2026 14:14:33 GMT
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
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_NAME","message":"Habit name must be 120 characters or less"}}
```

### TEST 6 — TC-06
Status: PASS
Expected: Previously added habit appears
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual (exit 0):
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 118
ETag: W/"76-v0vNDIpvCU8n1k+0/6/nZ2J08Q8"
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"781355c3-1aac-4ae0-b0eb-d0319c9ab13d","name":"Drink water","createdAt":"2026-12-21T14:14:33.261Z"}]}
```

### TEST 7 — TC-07
Status: PASS
Expected: 204 with empty body
Command: `curl.exe -sS -i -X DELETE http://localhost:3000/api/habits/781355c3-1aac-4ae0-b0eb-d0319c9ab13d`
Actual (exit 0):
```text
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5
```

### TEST 8 — TC-08
Status: PASS
Expected: 404 and {"error":{"code":"NOT_FOUND","message":"Habit not found"}}
Command: `curl.exe -sS -i -X DELETE http://localhost:3000/api/habits/not-existing-id`
Actual (exit 0):
```text
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 58
ETag: W/"3a-JwZAAs/X870NkffwQPrWxge/OqM"
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"NOT_FOUND","message":"Habit not found"}}
```

### TEST 9 — TC-09
Status: PASS
Expected: Added habit still exists after server restart
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"Read 10 pages\"}"`
Actual (exit 0):
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 117
ETag: W/"75-MdWfBI5wRRohdu4z3y4Klcyn83w"
Date: Mon, 21 Dec 2026 14:14:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"9a8a80a5-5dc7-48a3-9369-16279a69c111","name":"Read 10 pages","createdAt":"2026-12-21T14:14:33.439Z"}}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual (exit 0):
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 120
ETag: W/"78-MhpwmVaUnXPTkg1rIaSaLrcmhdk"
Date: Mon, 21 Dec 2026 14:14:34 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"9a8a80a5-5dc7-48a3-9369-16279a69c111","name":"Read 10 pages","createdAt":"2026-12-21T14:14:33.439Z"}]}
```

### TEST 10 — TC-10
Status: PASS
Expected: 400 and exact INVALID_JSON error envelope
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {bad`
Actual (exit 0):
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 77
ETag: W/"4d-7y1IRUJmBiJWhxHFBSEUW1xLsoY"
Date: Mon, 21 Dec 2026 14:14:34 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_JSON","message":"Request body must be valid JSON"}}
```

## Startup output
```text
> habit-tracker-local@1.0.0 start
> node src/server.js

Habit Tracker running on http://localhost:3000
```
```text
> habit-tracker-local@1.0.0 start
> node src/server.js

Habit Tracker running on http://localhost:3000
```
