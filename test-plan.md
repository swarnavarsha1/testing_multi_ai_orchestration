# Test Plan - Habit Streaks (v2)

Rules source: habit-streaks-spec.md + locked decisions in /mini_product#5388/all#47
Base URL: http://localhost:3000/api . Let T = server local date today (YYYY-MM-DD), T-1 = yesterday, etc.
Run order: fresh clone -> npm install -> npm start -> cases below -> npm test last.

## Setup
- Each case creates its own habit via POST /habits and uses its id (H).

## Check-in basics
TC-S01 First check-in today: POST /habits/H/checkin {} -> 200, completedDates == [T], streakDays == 1
TC-S02 Same-day repeat: repeat TC-S01 call -> 200, completedDates still [T] (no duplicate), streakDays == 1
TC-S03 Unknown habit: POST /habits/not-existing-id/checkin -> 404 envelope NOT_FOUND
TC-S04 Deleted habit: create H, DELETE it, then check in -> 404

## Streak math (use date override)
TC-S05 Consecutive: check in T-2, T-1, T -> streakDays == 3
TC-S06 Gap reset: check in T-3, then T -> streakDays == 1
TC-S07 Out-of-order input: check in T, T-2, T-1 (in that order) -> streakDays == 3, completedDates sorted
TC-S08 Last = yesterday: check in T-2, T-1 only -> GET shows streakDays == 2
TC-S09 Broken streak on GET: check in T-3, T-2 only -> GET shows streakDays == 0
TC-S10 Never checked in: new habit -> GET shows completedDates == [], streakDays == 0

## Date validation
TC-S11 Bad format: {"date":"2026-13-99"} -> 400 INVALID_DATE
TC-S12 Impossible date: {"date":"2026-02-30"} -> 400 INVALID_DATE (not rolled over to 2026-03-02)
TC-S13 Leap day valid: {"date":"2024-02-29"} -> 200
TC-S14 Future date: {"date": T+1} -> 400 INVALID_DATE
TC-S15 Wrong type/shape: {"date":20261221}, {"date":"21-12-2026"} -> 400 INVALID_DATE
TC-S16 Malformed JSON body -> 400 INVALID_JSON envelope (regression)

## Local date basis
TC-S17 Default "today" is local, not UTC: start server with TZ=Asia/Kolkata, check in with no date between 00:00-05:29 IST
        (or unit-test the date helper with a fixed clock, e.g. 2026-12-22T00:30+05:30) -> completedDates contains 2026-12-22, not 2026-12-21

## Persistence and migration
TC-S18 Restart keeps check-ins: check in, restart server, GET -> completedDates and streakDays unchanged
TC-S19 Old data without completedDates: put a v1 habit (no completedDates) in data file, start server, GET -> 200, completedDates [], streakDays 0; check-in works
TC-S20 Duplicate dates in file: data file has ["T","T","T-1"] -> GET streakDays == 2, no crash

## Regression (v1)
TC-S21 v1 cases TC-01..TC-10 still pass (add/list/delete/validation)
TC-S22 npm test passes and does not change data/habits.json

## UI (manual)
TC-S23 Row shows "Done today" button and "Streak: N day(s)"
TC-S24 Click Done today -> streak updates without reload; button disabled; label shows "Done today"
TC-S25 Reload page -> button stays disabled for today
