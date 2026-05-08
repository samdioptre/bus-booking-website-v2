const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Temporary in-memory users
const users = [];

// Signup
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const userExists = users.find((u) => u.username === username);
  if (userExists) {
    return res.status(400).json({ error: "User already exists" });
  }

  users.push({ username, password });

  return res.json({ message: "Signup successful! You can now login." });
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  return res.json({ message: "Login successful!" });
});

// Search Buses
app.post("/search-buses", (req, res) => {
  const { from, to, date, passengers } = req.body;

  if (!from || !to || !date || !passengers) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Dummy bus data
  const buses = [
    { id: 1, name: "Express Bus", from, to, date, seatsAvailable: 5 },
    { id: 2, name: "Comfort Bus", from, to, date, seatsAvailable: 2 },
    { id: 3, name: "Luxury Bus", from, to, date, seatsAvailable: 10 },
  ];

  res.json({ success: true, buses });
});

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Listen **after all routes are declared**
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
