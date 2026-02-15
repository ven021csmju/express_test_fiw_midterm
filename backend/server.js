const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// logs folder
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// API
app.get('/api/demo', (req, res) => {
  const log = `Access ${new Date().toISOString()} from ${req.ip}\n`;
  fs.appendFileSync(path.join(logsDir, 'access.log'), log);

  res.json({
    git: 'Git branch & commit workflow',
    docker: 'Dockerfile, Compose, Volume, Network'
  });
});

// error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});