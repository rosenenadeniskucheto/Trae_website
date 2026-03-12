const express = require('express')

module.exports = function(getPool, bcrypt) {
  const router = express.Router()

  router.get('/me', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'unauthorized' })
    try {
      const pool = getPool()
      if (!pool) return res.status(503).json({ error: 'db_unavailable' })
      const [rows] = await pool.query('SELECT id, username, email FROM users WHERE id = ?', [req.session.userId])
      if (!rows.length) return res.status(401).json({ error: 'unauthorized' })
      res.json(rows[0])
    } catch (e) {
      res.status(500).json({ error: 'server_error' })
    }
  })

  router.post('/register', async (req, res) => {
    const { username, email, password } = req.body
    if (!username || !email || !password) return res.status(400).json({ error: 'invalid_input' })
    try {
      const pool = getPool()
      if (!pool) return res.status(503).json({ error: 'db_unavailable' })
      const hash = await bcrypt.hash(password, 12)
      const [result] = await pool.query('INSERT INTO users (username, email, password_hash) VALUES (?,?,?)', [
        String(username).trim(),
        String(email).trim().toLowerCase(),
        hash
      ])
      req.session.userId = result.insertId
      res.json({ ok: true })
    } catch (e) {
      console.error('Registration error:', e)
      if (e && e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'email_exists' })
      res.status(500).json({ error: 'server_error' })
    }
  })

  router.post('/login', async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'invalid_input' })
    try {
      const pool = getPool()
      if (!pool) return res.status(503).json({ error: 'db_unavailable' })
      const [rows] = await pool.query('SELECT id, username, email, password_hash FROM users WHERE email = ?', [
        String(email).trim().toLowerCase()
      ])
      if (!rows.length) return res.status(401).json({ error: 'invalid_credentials' })
      const user = rows[0]
      const ok = await bcrypt.compare(password, user.password_hash)
      if (!ok) return res.status(401).json({ error: 'invalid_credentials' })
      req.session.userId = user.id
      res.json({ ok: true })
    } catch (e) {
      res.status(500).json({ error: 'server_error' })
    }
  })

  router.post('/logout', (req, res) => {
    req.session.destroy(() => {
      res.json({ ok: true })
    })
  })

  return router
}

