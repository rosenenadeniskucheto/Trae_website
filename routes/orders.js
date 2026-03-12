const express = require('express');

module.exports = function(getPool) {
  const router = express.Router();

  // POST /api/orders - Създаване на нова поръчка
  router.post('/orders', async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: 'unauthorized' });
    }

    const { type, quantity, deliveryDate, notes, fullName, companyName, phone, address } = req.body;

    if (!type || !quantity || !deliveryDate) {
      return res.status(400).json({ error: 'missing_fields' });
    }

    try {
      const pool = getPool();
      
      // 1. Намираме или актуализираме client_id за този потребител
      const [clients] = await pool.query('SELECT id FROM clients WHERE user_id = ?', [req.session.userId]);
      
      let clientId;
      if (clients.length === 0) {
        // Създаваме нов клиентски профил
        const [result] = await pool.query(
          'INSERT INTO clients (user_id, full_name, company_name, phone, address) VALUES (?, ?, ?, ?, ?)',
          [req.session.userId, fullName || '', companyName || '', phone || '', address || '']
        );
        clientId = result.insertId;
      } else {
        clientId = clients[0].id;
        // Актуализираме съществуващия профил с новите данни
        await pool.query(
          'UPDATE clients SET full_name = ?, company_name = ?, phone = ?, address = ? WHERE id = ?',
          [fullName || '', companyName || '', phone || '', address || '', clientId]
        );
      }

      // 2. Вмъкваме поръчката
      await pool.query(
        'INSERT INTO orders (client_id, pallet_type, quantity, delivery_date, notes) VALUES (?, ?, ?, ?, ?)',
        [clientId, type, quantity, deliveryDate, notes || '']
      );

      res.json({ ok: true, message: 'Order and profile updated successfully' });
    } catch (e) {
      console.error('Order creation error:', e);
      res.status(500).json({ error: 'server_error' });
    }
  });

  // GET /api/client-profile - Вземане на текущия профил на клиента
  router.get('/client-profile', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'unauthorized' });
    try {
      const pool = getPool();
      const [rows] = await pool.query('SELECT * FROM clients WHERE user_id = ?', [req.session.userId]);
      res.json(rows[0] || {});
    } catch (e) {
      res.status(500).json({ error: 'server_error' });
    }
  });

  // GET /api/orders - Вземане на поръчките на текущия потребител
  router.get('/orders', async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: 'unauthorized' });
    }

    try {
      const pool = getPool();
      const [rows] = await pool.query(`
        SELECT o.* FROM orders o
        JOIN clients c ON o.client_id = c.id
        WHERE c.user_id = ?
        ORDER BY o.created_at DESC
      `, [req.session.userId]);

      res.json(rows);
    } catch (e) {
      console.error('Fetch orders error:', e);
      res.status(500).json({ error: 'server_error' });
    }
  });

  return router;
};
