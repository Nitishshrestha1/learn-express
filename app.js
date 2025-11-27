const express = require('express');
const app = express();
const PORT = 3000;

// app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to my Express server!");
});

// Example API route
app.get("/hello", (req, res) => {
  res.json({ message: "Hello from Express!" });
});

// Example POST route
app.post("/users", (req, res) => {
  const user = req.body;
  res.json({ message: "User received", user });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});