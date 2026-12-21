# Test Report - Habit Streaks
Branch: main | Executed: 2026-12-21T21:48:08.426052+05:30
Tested commit: f66a1305b7f489827cc6ea67f43a4d3089705e69

## Summary
Total: 25 | ✅ Passed: 25 | ❌ Failed: 0 | ⚠️ Inconclusive: 0

Fresh clone; npm install; API cases before npm test; npm test last. Server local date T = 2026-12-21. UI cases run in headless Microsoft Edge via Playwright (real clicks).

## Results

### TC-S01
Status: PASS
Expected: 200, completedDates == [T], streakDays == 1
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-zTBcUGyiuUmZ3kJT0Xqu/yASqb8"
Date: Mon, 21 Dec 2026 16:17:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/febb1e34-23e3-423a-8bb1-c5392b129cc9/checkin -H "Content-Type: application/json" --data {}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-9NMBv5HjqHeNyN8qLdLgZWvi+50"
Date: Mon, 21 Dec 2026 16:17:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":["2026-12-21"],"streakDays":1}}
```

### TC-S02
Status: PASS
Expected: 200, completedDates still [T], streakDays == 1
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-7vd6C2BGetjrNsCUHVEd584lUB8"
Date: Mon, 21 Dec 2026 16:17:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/4f5866a6-c9d2-48ca-9a20-45bf4d7f8050/checkin -H "Content-Type: application/json" --data {}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-RxnKSk8xOYg2YtYgg+zlhbCbHKM"
Date: Mon, 21 Dec 2026 16:17:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/4f5866a6-c9d2-48ca-9a20-45bf4d7f8050/checkin -H "Content-Type: application/json" --data {}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-RxnKSk8xOYg2YtYgg+zlhbCbHKM"
Date: Mon, 21 Dec 2026 16:17:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1}}
```

### TC-S03
Status: PASS
Expected: 404 NOT_FOUND envelope
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/not-existing-id/checkin -H "Content-Type: application/json" --data {}`
Actual:
```text
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 58
ETag: W/"3a-JwZAAs/X870NkffwQPrWxge/OqM"
Date: Mon, 21 Dec 2026 16:17:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"NOT_FOUND","message":"Habit not found"}}
```

### TC-S04
Status: PASS
Expected: 404 after delete
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-CkWmN/NWFsrTDU6L0qQ3GBKcxV8"
Date: Mon, 21 Dec 2026 16:17:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"58c24d14-5dc4-408f-98b5-ee5280df771f","name":"h","createdAt":"2026-12-21T16:17:52.003Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X DELETE http://localhost:3000/api/habits/58c24d14-5dc4-408f-98b5-ee5280df771f`
Actual:
```text
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/58c24d14-5dc4-408f-98b5-ee5280df771f/checkin -H "Content-Type: application/json" --data {}`
Actual:
```text
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 58
ETag: W/"3a-JwZAAs/X870NkffwQPrWxge/OqM"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"NOT_FOUND","message":"Habit not found"}}
```

### TC-S05
Status: PASS
Expected: streakDays == 3
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-eDruUUJSLmUC+eDo3305XKg5txo"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/52c45152-8933-4606-bab2-5730a5f0fd1c/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-19\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-DbfzL/1iJBYPz7mCihki72SUqRM"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19"],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/52c45152-8933-4606-bab2-5730a5f0fd1c/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-20\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 165
ETag: W/"a5-speSablnp+4n9l67tyZL1UzpKnY"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/52c45152-8933-4606-bab2-5730a5f0fd1c/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-21\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 178
ETag: W/"b2-6ElJniBJn2vptOje/Hqe97QiOio"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3}}
```

### TC-S06
Status: PASS
Expected: streakDays == 1
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-irddo7K2St0Ga7mfY/WJZE5ZbYc"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/2a00efd5-7d78-4a5f-abeb-a288d0d762ed/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-18\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-abautxqCdK/LDG4YRs0CzPjbF14"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18"],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/2a00efd5-7d78-4a5f-abeb-a288d0d762ed/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-21\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 165
ETag: W/"a5-kgguFkT9pWSig5W7kURlZ86xx2U"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18","2026-12-21"],"streakDays":1}}
```

### TC-S07
Status: PASS
Expected: streakDays == 3, completedDates sorted
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-ApwFMmbTTo4+zC6yn1yxHedpf60"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/bd6df5dd-0cda-44a7-a33c-1a0c807fe90e/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-21\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-9jp0xgwTWEKdRL+Cnp1uhRFVATI"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-21"],"streakDays":1}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/bd6df5dd-0cda-44a7-a33c-1a0c807fe90e/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-19\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 165
ETag: W/"a5-X6d8DcyGHcIiX5QGi7jLE6AloZw"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-21"],"streakDays":1}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/bd6df5dd-0cda-44a7-a33c-1a0c807fe90e/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-20\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 178
ETag: W/"b2-3rBN/nTNfp5jamQn6i1Uqs0qtLs"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3}}
```

### TC-S08
Status: PASS
Expected: GET streakDays == 2
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-TtgMLRVsGghRg8WWvNoS2m1q4II"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/cf5784c3-79ea-43a4-80e3-d94ea28b8016/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-19\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-NKLYf66cDMf6Wh+RhQWiCTtcT2M"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19"],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/cf5784c3-79ea-43a4-80e3-d94ea28b8016/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-20\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 165
ETag: W/"a5-02mwUiyAl0TVn+bwCqUfqu2zu9E"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2}}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 948
ETag: W/"3b4-bMsYcz6SyDT/Ciia29MakVLca7c"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2},{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18","2026-12-21"],"streakDays":1},{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1},{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":["2026-12-21"],"streakDays":1}]}
```

### TC-S09
Status: PASS
Expected: GET streakDays == 0
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-RV+mOcssPsJ5/RMDfh/Dd3P4jAU"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/348d4394-a757-407d-be87-8709f8d03c90/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-18\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-2BP8PrePJ/vosBO5u/lE/8zjVuE"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":["2026-12-18"],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/348d4394-a757-407d-be87-8709f8d03c90/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-19\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 165
ETag: W/"a5-GO7DVkhNoxnT+O/hItZQfdvk7R0"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":["2026-12-18","2026-12-19"],"streakDays":0}}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 1104
ETag: W/"450-Yb2PwwtMLBkofkPEqakIvRcJ+iI"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":["2026-12-18","2026-12-19"],"streakDays":0},{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2},{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18","2026-12-21"],"streakDays":1},{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1},{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":["2026-12-21"],"streakDays":1}]}
```

### TC-S10
Status: PASS
Expected: completedDates == [], streakDays == 0
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-JX7VL2BRx11Rs+CbMlu5epvmZVw"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"ee796d6f-6ba9-4385-9338-e700d37f90ee","name":"h","createdAt":"2026-12-21T16:17:52.660Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 1235
ETag: W/"4d3-x3sq50VLLS66QG78Xi4z7ir6gXE"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"ee796d6f-6ba9-4385-9338-e700d37f90ee","name":"h","createdAt":"2026-12-21T16:17:52.660Z","completedDates":[],"streakDays":0},{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":["2026-12-18","2026-12-19"],"streakDays":0},{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2},{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18","2026-12-21"],"streakDays":1},{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1},{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":["2026-12-21"],"streakDays":1}]}
```

### TC-S11
Status: PASS
Expected: 400 INVALID_DATE
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-PfiJXqPkwzyJlicZtV4RS0IgNj4"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"f64615df-f418-42ed-8ebc-f385b34ff049","name":"h","createdAt":"2026-12-21T16:17:52.705Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/f64615df-f418-42ed-8ebc-f385b34ff049/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-13-99\"}`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 95
ETag: W/"5f-7KS8Bb183SNg0CYncFkao1WUPdM"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_DATE","message":"Date must be a valid local date not in the future"}}
```

### TC-S12
Status: PASS
Expected: 400 INVALID_DATE, not rolled over
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-T8ceIoAIwHGTvFGHFSkOhJwtwNY"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"0bab4968-b877-4723-a16a-31761cb9eabe","name":"h","createdAt":"2026-12-21T16:17:52.759Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/0bab4968-b877-4723-a16a-31761cb9eabe/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-02-30\"}`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 95
ETag: W/"5f-7KS8Bb183SNg0CYncFkao1WUPdM"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_DATE","message":"Date must be a valid local date not in the future"}}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 1497
ETag: W/"5d9-emnLEOaJiNX1sbAbUtgtkcstt4M"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"0bab4968-b877-4723-a16a-31761cb9eabe","name":"h","createdAt":"2026-12-21T16:17:52.759Z","completedDates":[],"streakDays":0},{"id":"f64615df-f418-42ed-8ebc-f385b34ff049","name":"h","createdAt":"2026-12-21T16:17:52.705Z","completedDates":[],"streakDays":0},{"id":"ee796d6f-6ba9-4385-9338-e700d37f90ee","name":"h","createdAt":"2026-12-21T16:17:52.660Z","completedDates":[],"streakDays":0},{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":["2026-12-18","2026-12-19"],"streakDays":0},{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2},{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18","2026-12-21"],"streakDays":1},{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1},{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":["2026-12-21"],"streakDays":1}]}
```

### TC-S13
Status: PASS
Expected: 200
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-EiPI1/EnSGu71pCcRU4FxtAZGqc"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"a4f50237-f2a7-40ed-b100-ee1312893a52","name":"h","createdAt":"2026-12-21T16:17:52.839Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/a4f50237-f2a7-40ed-b100-ee1312893a52/checkin -H "Content-Type: application/json" --data {\"date\":\"2024-02-29\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-95s60j5i1RBgYNZUabK+VTLn2w8"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"a4f50237-f2a7-40ed-b100-ee1312893a52","name":"h","createdAt":"2026-12-21T16:17:52.839Z","completedDates":["2024-02-29"],"streakDays":0}}
```

### TC-S14
Status: PASS
Expected: 400 INVALID_DATE
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-WGGuAc0TmpEND17lLUhVFoypO3M"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"ea1c80b1-1962-4025-b46d-93d5350d45fc","name":"h","createdAt":"2026-12-21T16:17:52.895Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/ea1c80b1-1962-4025-b46d-93d5350d45fc/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-22\"}`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 95
ETag: W/"5f-7KS8Bb183SNg0CYncFkao1WUPdM"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_DATE","message":"Date must be a valid local date not in the future"}}
```

### TC-S15
Status: PASS
Expected: 400 INVALID_DATE for both bodies
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-/J2Zm55sMNEmP8F+DnyANKSzNoE"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"f7f69593-33f9-4dcd-987f-6bfb6a793701","name":"h","createdAt":"2026-12-21T16:17:52.953Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/f7f69593-33f9-4dcd-987f-6bfb6a793701/checkin -H "Content-Type: application/json" --data {\"date\":20261221}`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 95
ETag: W/"5f-7KS8Bb183SNg0CYncFkao1WUPdM"
Date: Mon, 21 Dec 2026 16:17:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_DATE","message":"Date must be a valid local date not in the future"}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/f7f69593-33f9-4dcd-987f-6bfb6a793701/checkin -H "Content-Type: application/json" --data {\"date\":\"21-12-2026\"}`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 95
ETag: W/"5f-7KS8Bb183SNg0CYncFkao1WUPdM"
Date: Mon, 21 Dec 2026 16:17:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_DATE","message":"Date must be a valid local date not in the future"}}
```

### TC-S16
Status: PASS
Expected: 400 INVALID_JSON envelope
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {bad`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 77
ETag: W/"4d-7y1IRUJmBiJWhxHFBSEUW1xLsoY"
Date: Mon, 21 Dec 2026 16:17:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_JSON","message":"Request body must be valid JSON"}}
```

### TC-S17
Status: PASS
Expected: fixed clock 2026-12-22T00:30+05:30 with TZ=Asia/Kolkata -> 2026-12-22
Command: `TZ=Asia/Kolkata node -e "process.env.TZ='Asia/Kolkata';const {localDateString}=require('./src/streaks');console.log(localDateString(new Date('2026-12-22T00:30:00+05:30')))"`
Actual:
```text
2026-12-22
```

### TC-S18
Status: PASS
Expected: completedDates and streakDays unchanged after restart
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"h\"}`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 140
ETag: W/"8c-WqZ+rBXYM0O/5qpNjMIHx0PTFQ4"
Date: Mon, 21 Dec 2026 16:17:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"b2c21174-2be4-4f48-8d9b-8e5cbbe710d1","name":"h","createdAt":"2026-12-21T16:17:53.141Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/b2c21174-2be4-4f48-8d9b-8e5cbbe710d1/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-20\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-FLPcmA9nOSYnNfSKfMA6kZFmRls"
Date: Mon, 21 Dec 2026 16:17:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"b2c21174-2be4-4f48-8d9b-8e5cbbe710d1","name":"h","createdAt":"2026-12-21T16:17:53.141Z","completedDates":["2026-12-20"],"streakDays":1}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/b2c21174-2be4-4f48-8d9b-8e5cbbe710d1/checkin -H "Content-Type: application/json" --data {\"date\":\"2026-12-21\"}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 165
ETag: W/"a5-PRLOLLVonQxQlocL7i1/bGaXC9k"
Date: Mon, 21 Dec 2026 16:17:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"b2c21174-2be4-4f48-8d9b-8e5cbbe710d1","name":"h","createdAt":"2026-12-21T16:17:53.141Z","completedDates":["2026-12-20","2026-12-21"],"streakDays":2}}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 2058
ETag: W/"80a-mPRbR/loSfCiNOSSoVnSu3waXHQ"
Date: Mon, 21 Dec 2026 16:17:53 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"b2c21174-2be4-4f48-8d9b-8e5cbbe710d1","name":"h","createdAt":"2026-12-21T16:17:53.141Z","completedDates":["2026-12-20","2026-12-21"],"streakDays":2},{"id":"f7f69593-33f9-4dcd-987f-6bfb6a793701","name":"h","createdAt":"2026-12-21T16:17:52.953Z","completedDates":[],"streakDays":0},{"id":"ea1c80b1-1962-4025-b46d-93d5350d45fc","name":"h","createdAt":"2026-12-21T16:17:52.895Z","completedDates":[],"streakDays":0},{"id":"a4f50237-f2a7-40ed-b100-ee1312893a52","name":"h","createdAt":"2026-12-21T16:17:52.839Z","completedDates":["2024-02-29"],"streakDays":0},{"id":"0bab4968-b877-4723-a16a-31761cb9eabe","name":"h","createdAt":"2026-12-21T16:17:52.759Z","completedDates":[],"streakDays":0},{"id":"f64615df-f418-42ed-8ebc-f385b34ff049","name":"h","createdAt":"2026-12-21T16:17:52.705Z","completedDates":[],"streakDays":0},{"id":"ee796d6f-6ba9-4385-9338-e700d37f90ee","name":"h","createdAt":"2026-12-21T16:17:52.660Z","completedDates":[],"streakDays":0},{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":["2026-12-18","2026-12-19"],"streakDays":0},{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2},{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18","2026-12-21"],"streakDays":1},{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1},{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":["2026-12-21"],"streakDays":1}]}
```
Command: `server restarted`
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 2058
ETag: W/"80a-mPRbR/loSfCiNOSSoVnSu3waXHQ"
Date: Mon, 21 Dec 2026 16:17:54 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"b2c21174-2be4-4f48-8d9b-8e5cbbe710d1","name":"h","createdAt":"2026-12-21T16:17:53.141Z","completedDates":["2026-12-20","2026-12-21"],"streakDays":2},{"id":"f7f69593-33f9-4dcd-987f-6bfb6a793701","name":"h","createdAt":"2026-12-21T16:17:52.953Z","completedDates":[],"streakDays":0},{"id":"ea1c80b1-1962-4025-b46d-93d5350d45fc","name":"h","createdAt":"2026-12-21T16:17:52.895Z","completedDates":[],"streakDays":0},{"id":"a4f50237-f2a7-40ed-b100-ee1312893a52","name":"h","createdAt":"2026-12-21T16:17:52.839Z","completedDates":["2024-02-29"],"streakDays":0},{"id":"0bab4968-b877-4723-a16a-31761cb9eabe","name":"h","createdAt":"2026-12-21T16:17:52.759Z","completedDates":[],"streakDays":0},{"id":"f64615df-f418-42ed-8ebc-f385b34ff049","name":"h","createdAt":"2026-12-21T16:17:52.705Z","completedDates":[],"streakDays":0},{"id":"ee796d6f-6ba9-4385-9338-e700d37f90ee","name":"h","createdAt":"2026-12-21T16:17:52.660Z","completedDates":[],"streakDays":0},{"id":"348d4394-a757-407d-be87-8709f8d03c90","name":"h","createdAt":"2026-12-21T16:17:52.545Z","completedDates":["2026-12-18","2026-12-19"],"streakDays":0},{"id":"cf5784c3-79ea-43a4-80e3-d94ea28b8016","name":"h","createdAt":"2026-12-21T16:17:52.424Z","completedDates":["2026-12-19","2026-12-20"],"streakDays":2},{"id":"bd6df5dd-0cda-44a7-a33c-1a0c807fe90e","name":"h","createdAt":"2026-12-21T16:17:52.308Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"2a00efd5-7d78-4a5f-abeb-a288d0d762ed","name":"h","createdAt":"2026-12-21T16:17:52.219Z","completedDates":["2026-12-18","2026-12-21"],"streakDays":1},{"id":"52c45152-8933-4606-bab2-5730a5f0fd1c","name":"h","createdAt":"2026-12-21T16:17:52.091Z","completedDates":["2026-12-19","2026-12-20","2026-12-21"],"streakDays":3},{"id":"4f5866a6-c9d2-48ca-9a20-45bf4d7f8050","name":"h","createdAt":"2026-12-21T16:17:51.890Z","completedDates":["2026-12-21"],"streakDays":1},{"id":"febb1e34-23e3-423a-8bb1-c5392b129cc9","name":"h","createdAt":"2026-12-21T16:17:51.830Z","completedDates":["2026-12-21"],"streakDays":1}]}
```

### TC-S19
Status: PASS
Expected: 200, completedDates [], streakDays 0; check-in works
Command: `wrote data/habits.json: [{"id": "v1-old", "name": "Old habit", "createdAt": "2026-12-01T00:00:00.000Z"}]`
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 121
ETag: W/"79-FtiWY0NheTSJsAPicviy5o1V21o"
Date: Mon, 21 Dec 2026 16:17:56 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"v1-old","name":"Old habit","createdAt":"2026-12-01T00:00:00.000Z","completedDates":[],"streakDays":0}]}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits/v1-old/checkin -H "Content-Type: application/json" --data {}`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 130
ETag: W/"82-y2Bxkzwa4vKJMVjxUAR9Y6flXjs"
Date: Mon, 21 Dec 2026 16:17:56 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"v1-old","name":"Old habit","createdAt":"2026-12-01T00:00:00.000Z","completedDates":["2026-12-21"],"streakDays":1}}
```

### TC-S20
Status: PASS
Expected: streakDays == 2, no crash
Command: `wrote data/habits.json: [{"id": "dup", "name": "Dup", "createdAt": "2026-12-01T00:00:00.000Z", "completedDates": ["2026-12-21", "2026-12-21", "2026-12-20"]}]`
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 137
ETag: W/"89-yJ2bgcIdhAfDm1/lF1gZOp+S0jU"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"dup","name":"Dup","createdAt":"2026-12-01T00:00:00.000Z","completedDates":["2026-12-20","2026-12-21"],"streakDays":2}]}
```

### TC-S21
Status: PASS
Expected: v1 TC-01..TC-10 all pass
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/health`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 11
ETag: W/"b-Ai2R8hgEarLmHKwesT1qcY913ys"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"ok":true}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 137
ETag: W/"89-yJ2bgcIdhAfDm1/lF1gZOp+S0jU"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"dup","name":"Dup","createdAt":"2026-12-01T00:00:00.000Z","completedDates":["2026-12-20","2026-12-21"],"streakDays":2}]}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"Drink water\"}"`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 150
ETag: W/"96-E9v/3R0aF9JiXAAQ69KshDc2J2c"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"8bf159c8-3c53-455f-b1d3-e52957adba64","name":"Drink water","createdAt":"2026-12-21T16:17:58.735Z","completedDates":[],"streakDays":0}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"   \"}"`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 68
ETag: W/"44-5lDJLXh3eppxFAaHEBqIqZQn07o"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_NAME","message":"Habit name is required"}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {\"name\":\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\"}`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 87
ETag: W/"57-oxJI3V4l0rvijiHGmkiAvzoXdrQ"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_NAME","message":"Habit name must be 120 characters or less"}}
```
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 278
ETag: W/"116-slLa88ALFFyj3UIfLwmSiZYtTkw"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"8bf159c8-3c53-455f-b1d3-e52957adba64","name":"Drink water","createdAt":"2026-12-21T16:17:58.735Z","completedDates":[],"streakDays":0},{"id":"dup","name":"Dup","createdAt":"2026-12-01T00:00:00.000Z","completedDates":["2026-12-20","2026-12-21"],"streakDays":2}]}
```
Command: `curl.exe -sS -i -X DELETE http://localhost:3000/api/habits/8bf159c8-3c53-455f-b1d3-e52957adba64`
Actual:
```text
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5
```
Command: `curl.exe -sS -i -X DELETE http://localhost:3000/api/habits/not-existing-id`
Actual:
```text
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 58
ETag: W/"3a-JwZAAs/X870NkffwQPrWxge/OqM"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"NOT_FOUND","message":"Habit not found"}}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"Read 10 pages\"}"`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152
ETag: W/"98-w8mR8v6CmB3eu4QRiQ6rwHWDmbA"
Date: Mon, 21 Dec 2026 16:17:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"315affca-6bb2-4977-b20c-505588870a8c","name":"Read 10 pages","createdAt":"2026-12-21T16:17:58.944Z","completedDates":[],"streakDays":0}}
```
Command: `server restarted`
Command: `curl.exe -sS -i -X GET http://localhost:3000/api/habits`
Actual:
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 280
ETag: W/"118-hRcZYO2nCwQx0D6CqgKOPBM9c94"
Date: Mon, 21 Dec 2026 16:18:00 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habits":[{"id":"315affca-6bb2-4977-b20c-505588870a8c","name":"Read 10 pages","createdAt":"2026-12-21T16:17:58.944Z","completedDates":[],"streakDays":0},{"id":"dup","name":"Dup","createdAt":"2026-12-01T00:00:00.000Z","completedDates":["2026-12-20","2026-12-21"],"streakDays":2}]}
```
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data {bad`
Actual:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 77
ETag: W/"4d-7y1IRUJmBiJWhxHFBSEUW1xLsoY"
Date: Mon, 21 Dec 2026 16:18:00 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":{"code":"INVALID_JSON","message":"Request body must be valid JSON"}}
```
Command: `TC-01..TC-10 results: [True, True, True, True, True, True, True, True, True, True]`

### TC-S22
Status: PASS
Expected: npm test passes; data/habits.json unchanged
Command: `npm test`
Actual:
```text

> habit-tracker-local@1.0.0 test
> vitest run


 RUN  v2.1.9 C:/Users/mohan/.alook/daemon/HtyQSsrdA0jBLjZqpNpS1/streak-qa4

 âœ“ tests/habit-api.test.js (11 tests) 242ms

 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  21:48:07
   Duration  1.18s (transform 31ms, setup 0ms, collect 346ms, tests 242ms, environment 0ms, prepare 218ms)
```
Command: `data/habits.json sha256 before=48b5236cf51ad5ca57781cb275ea84bab2b7b120b33f8e9fcccd542394f3e7f4 after=48b5236cf51ad5ca57781cb275ea84bab2b7b120b33f8e9fcccd542394f3e7f4`

### TC-S23
Status: PASS
Expected: Row shows "Done today" button and "Streak: N day(s)"
Command: `wrote data/habits.json: []`
Command: `curl.exe -sS -i -X POST http://localhost:3000/api/habits -H "Content-Type: application/json" --data "{\"name\":\"UI habit\"}"`
Actual:
```text
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 147
ETag: W/"93-T1B3lzkzrlloY5bVYwPFmevxNtk"
Date: Mon, 21 Dec 2026 16:18:02 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"habit":{"id":"025669b1-8fd1-4731-864c-a58d80cf7044","name":"UI habit","createdAt":"2026-12-21T16:18:02.967Z","completedDates":[],"streakDays":0}}
```
Command: `S23 row text: "UI habit\nCreated: 21/12/2026, 9:48:02 pm\nStreak: 0 day(s)\nDone todayDelete"`
Command: `S23 button text: "Done today"`

### TC-S24
Status: PASS
Expected: Click Done today -> streak updates without reload; button disabled; label "Done today"
Command: `S24 after click row text: "UI habit\nCreated: 21/12/2026, 9:48:02 pm\nStreak: 1 day(s)\nDone todayDelete"`
Command: `S24 disabled=True label='Done today' navigations=[]`

### TC-S25
Status: PASS
Expected: Reload page -> button stays disabled for today
Command: `S25 after reload disabled=True label='Done today'`
