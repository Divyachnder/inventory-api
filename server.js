const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// In-memory "database"
let items = [];

// Routes
app.get('/', (req, res) => {
  res.send("Inventory API is Running");
});

app.get('/health', (req, res) => {
  res.json({ status: "Server is healthy" });
});

app.post('/items', (req, res) => {
  const { name, quantity, price } = req.body;
  if (!name || quantity == null || price == null) {
    return res.status(400).json({ error: "All fields are required" });
  }
  const newItem = { id: items.length + 1, name, quantity, price };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.get('/items', (req, res) => {
  res.json(items);
});

// 404 Middleware
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
