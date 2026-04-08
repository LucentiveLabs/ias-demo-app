const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Users routes
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ]);
});

app.get("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid user ID" });
  res.json({ id, name: "Alice", email: "alice@example.com" });
});

// Products routes
app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Widget", price: 9.99 },
    { id: 2, name: "Gadget", price: 19.99 },
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
