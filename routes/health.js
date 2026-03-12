const express = require('express')

module.exports = function() {
  const router = express.Router()
  router.get('/health', (req, res) => {
    res.json({ ok: true, time: Date.now() })
  })
  return router
}

