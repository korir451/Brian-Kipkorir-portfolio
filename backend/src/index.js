const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');


const app = express();

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'messages.json');

// ---------------- Security & middleware ----------------
app.use(helmet({
  contentSecurityPolicy: false, // keep it simple for a portfolio site
}));
app.use(cors({
  origin: true,
}));
app.use(express.json({ limit: '64kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ messages: [] }, null, 2));
  }
}

function readMessages() {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.messages)) return { messages: [] };
    return parsed;
  } catch {
    return { messages: [] };
  }
}

function writeMessages(data) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

async function tryInsertMySqlMessage(newMessage) {
  const mysqlHost = process.env.MYSQL_HOST;
  const mysqlPort = process.env.MYSQL_PORT;
  const mysqlUser = process.env.MYSQL_USER;
  const mysqlPassword = process.env.MYSQL_PASSWORD;
  const mysqlDatabase = process.env.MYSQL_DATABASE;

  if (!mysqlHost || !mysqlUser || !mysqlDatabase) return false;

  const pool = await mysql.createPool({
    host: mysqlHost,
    port: mysqlPort ? Number(mysqlPort) : 3306,
    user: mysqlUser,
    password: mysqlPassword || '',
    database: mysqlDatabase,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  });

  try {
    const [result] = await pool.execute(
      `INSERT INTO contact_messages (createdAt, name, email, subject, message, userAgent, ip)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)` ,
      [
        newMessage.createdAt,
        newMessage.name,
        newMessage.email,
        newMessage.subject,
        newMessage.message,
        newMessage.userAgent,
        newMessage.ip,
      ]
    );

    // MySQL auto id
    newMessage.id = result.insertId ? String(result.insertId) : newMessage.id;
    return true;
  } finally {
    await pool.end();
  }
}


function sanitize(str) {
  return String(str ?? '').trim();
}

function isValidEmail(email) {
  // basic, pragmatic check
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateContactPayload(body) {
  const name = sanitize(body?.name);
  const email = sanitize(body?.email);
  const subject = sanitize(body?.subject);
  const message = sanitize(body?.message);

  const errors = [];

  if (!name || name.length < 2 || name.length > 80) {
    errors.push('name must be between 2 and 80 characters');
  }
  if (!email || !isValidEmail(email)) {
    errors.push('email must be a valid email address');
  }
  if (!subject || subject.length < 3 || subject.length > 120) {
    errors.push('subject must be between 3 and 120 characters');
  }
  if (!message || message.length < 10 || message.length > 2000) {
    errors.push('message must be between 10 and 2000 characters');
  }

  return { name, email, subject, message, errors };
}

// ---------------- Routes ----------------
app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/contact', contactLimiter, (req, res) => {
  const { name, email, subject, message, errors } = validateContactPayload(req.body);

  if (errors.length) {
    return res.status(400).json({
      ok: false,
      error: 'validation_error',
      details: errors,
    });
  }

  const newMessage = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    createdAt: new Date().toISOString(),
    name,
    email,
    subject,
    message,
    userAgent: req.headers['user-agent'] || null,
    ip: req.ip || null,
  };

  // Try MySQL first (if configured), otherwise fall back to JSON file.
  try {
    const inserted = await tryInsertMySqlMessage(newMessage);
    if (inserted) {
      return res.status(201).json({
        ok: true,
        message: 'Message received',
        id: newMessage.id,
      });
    }
  } catch (e) {
    console.error('MySQL insert failed, falling back to JSON file:', e);
  }

  const submissions = readMessages();
  submissions.messages.push(newMessage);
  writeMessages(submissions);

  return res.status(201).json({
    ok: true,
    message: 'Message received',
    id: newMessage.id,
  });

});

// ---------------- Error handler ----------------
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ ok: false, error: 'internal_error' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

