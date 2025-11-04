const express = require('express');
const app = express();
const port = 3000;

// Add this to allow requests from your Angular app
const cors = require('cors');
app.use(cors()); // <-- Add this

// Your new API endpoint
app.get('/api/data', (req, res) => {
  res.json({ message: 'This message came from the backend!' });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});

