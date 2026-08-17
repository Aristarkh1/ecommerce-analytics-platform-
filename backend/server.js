const express = require('express');
const cors = require('cors');
const statsRoutes = require('./routes/stats');

const app = express();
app.use(cors());
app.use('/api/stats', statsRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend API запущен на порту ${PORT}`);
});