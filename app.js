const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello from Docker!</h1>
    <p>This Node.js app is running in a container</p>
    <p>Current time: ${new Date().toLocaleString()}</p>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.get('/health2', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});