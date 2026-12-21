# Habit Tracker (Local)

Simple local app to:
- Add a habit
- View all habits in one list
- Mark habits done for today
- See current streak days
- Delete a habit

## Run locally

1. Open terminal in:
   `D:\nlp-sql\testing_multi_ai_orchestration\demo-testing\testing_multi_ai_orchestration`
2. Install dependencies:
   `npm install`
3. Start app:
   `npm start`
4. Open:
   `http://localhost:3000`

## API

- `GET /api/health`
- `GET /api/habits`
- `POST /api/habits` with `{ "name": "read 10 pages" }`
- `POST /api/habits/:id/checkin` with optional `{ "date": "YYYY-MM-DD" }`
- `DELETE /api/habits/:id`

All non-2xx errors use:
```json
{ "error": { "code": "STRING_CODE", "message": "Human-readable message" } }
```

## Data storage

- File: `data/habits.json`
- Persists across app restarts on same machine.
- Optional override: set `HABITS_DATA_FILE` to use a different file path.

## Run tests

`npm test`
