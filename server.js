import express from "express";
import jwt from "jsonwebtoken";

const app = express();

const SECRET = "mysecretkey";

// 👉 Generate Token (20 sec)
app.get("/generate", (req, res) => {
  const token = jwt.sign({ user: "Pradip" }, SECRET, {
    expiresIn: "50s",
  });

  res.json({ token });
});

// 👉 Verify Token
app.get("/verify", (req, res) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.json({ message: "No token provided" });
  }

  try {
    jwt.verify(token, SECRET);
    res.json({ message: "Token is valid ✅" });
  } catch (error) {
    res.json({ message: "Token expired ❌" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));