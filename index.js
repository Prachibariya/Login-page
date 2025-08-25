const express = require("express");
const cors = require("cors"); // ✅ add this
const app = express();
const PORT = 5000;

app.use(cors()); // ✅ allow frontend to talk with backend
app.use(express.json());


// Mock "database"
const users = [
  { username: "prachi", password: "1234" },
  { username: "admin", password: "admin123" }
];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Login API 🚀");
});

// Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.json({ success: true, message: `Welcome ${username}! 🎉` });
  } else {
    res.json({ success: false, message: "❌ Invalid Credentials" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
