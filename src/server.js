const express = require('express');
const { Pool } = require('pg');

const app = express();
const db = new Pool(); // reads PGHOST, PGUSER, PGDATABASE, PGPASSWORD from the environment
app.use(express.json());

// take an order
app.post('/orders', async (req, res) => {
  const { item, qty } = req.body;
  const { rows } = await db.query('INSERT INTO orders (item, qty, status) VALUES ($1, $2, $3) RETURNING *', [item, qty, 'new']);
  res.status(201).json(rows[0]);
});

// track an order
app.get('/orders/:id', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM orders WHERE id = $1', [req.params.id]);
  rows[0] ? res.json(rows[0]) : res.sendStatus(404);
});

app.listen(process.env.PORT || 3000);
