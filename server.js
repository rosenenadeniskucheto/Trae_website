const express = require('express')
const session = require('express-session')
const bcrypt = require('bcrypt')
const mysql = require('mysql2/promise')
const path = require('path')
require('dotenv').config()

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'dev_secret_change_me',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 }
  })
)

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'organic_pallets',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306
}

let pool
async function initDb() {
  try {
    pool = await mysql.createPool({ ...dbConfig, connectionLimit: 10 })
    // Test connection
    const [test] = await pool.query('SELECT 1')
    console.log('Database connection tested successfully')
    
    await pool.query(
      'CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(100) NOT NULL, email VARCHAR(191) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)'
    )
    console.log('Database initialized successfully')
  } catch (e) {
    console.error('DB init error', e.message)
  }
}
initDb()

app.use(express.static(path.join(__dirname, 'public')))

const getPool = () => pool
const authRouter = require('./routes/auth')(getPool, bcrypt)
const ordersRouter = require('./routes/orders')(getPool)
const healthRouter = require('./routes/health')()
const contactsRouter = require('./routes/contacts')(getPool);
app.use('/api', authRouter)
app.use('/api', ordersRouter)
app.use('/api', healthRouter)
app.use('/api/contacts', contactsRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

const port = process.env.PORT ? Number(process.env.PORT) : 3000
app.listen(port, () => {
  console.log(`Server is running at: http://localhost:${port}/`)
})
