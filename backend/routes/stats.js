const express = require('express');
const router = express.Router();
const { createClient } = require('@clickhouse/client');

const client = createClient({
  host:ECT
    event_id,
    event_type,
    user_id,
    produ
  username: process.env.CH_USER,
  password: process.env.CH_PASSWORD,
  database: process.env.CH_DATABASE,
});

router.get('/hourly-sales', async (req, res) => {
  try {
    const result = await client.query({
      query: `
        SELECT hour, product, total_purchases, total_revenue
        FROM hourly_sales_agg
        ORDER BY hour DESC
        LIMIT 50
      `,
      format: 'JSONEachRow',
    });
    const data = await result.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка запроса к ClickHouse' });
  }
});

router.get('/live-events', async (req, res) => {
  try {
    const result = await client.query({
      query: `
        SELECT event_type, product, price, event_time, country
        FROM user_events
        ORDER BY event_time DESC
        LIMIT 20
      `,
      format: 'JSONEachRow',
    });
    const data = await result.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка запроса к ClickHouse' });
  }
});

router.get('/orders-summary', async (req, res) => {
  try {
    const result = await client.query({
      query: `
        SELECT product, count() as total_orders, sum(amount) as total_amount
        FROM orders_batch
        GROUP BY product
        ORDER BY total_amount DESC
      `,
      format: 'JSONEachRow',
    });
    const data = await result.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка запроса к ClickHouse' });
  }
});

module.exports = router;