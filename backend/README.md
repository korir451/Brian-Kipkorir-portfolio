# BKipkorir Portfolio Backend

Node.js + Express backend to accept contact form submissions.

## Run locally

### 1) Install dependencies
```bash
cd backend
npm install
```

### 2) Start server
```bash
npm start
```

Server runs at: http://localhost:3000

## Endpoints

- `GET /health` → health check
- `POST /api/contact` → accepts `{ name, email, subject, message }`

By default, submissions are stored in:
- `backend/data/messages.json`

If MySQL is configured (see `.env.example`), submissions are also inserted into MySQL table `contact_messages` (and JSON fallback still applies if MySQL fails). 


## Test with curl

```bash
curl -i -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Kamau\",\"email\":\"john@example.com\",\"subject\":\"Hello\",\"message\":\"Hi Brian, I would like to discuss a project.\"}"
```

