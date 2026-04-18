import express from "express";
import session from "express-session";

const app = express();



// ✅ Session config (30 sec)
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 30 * 1000, // ⏱️ 30 seconds
    },
  })
);

// ✅ Login route (ONLY creates session once)
app.get("/login", (req, res) => {
  req.session.user = "Pradip";

  res.send(`
    <h2>Login Successful ✅</h2>
    <p>Session will expire in 30 seconds</p>
    <a href="/dashboard">Go to Dashboard</a>
  `);
});

// ✅ Dashboard (check session)
app.get("/dashboard", (req, res) => {
  if (!req.session.user) {
    return res.send(`
      <h2>Session expired ❌</h2>
      <a href="/login">Login Again</a>
    `);
  }

  res.send(`
    <h2>Welcome ${req.session.user} ✅</h2>
    <p>Session active</p>
    <p>Wait 30 seconds and refresh</p>
  `);
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:5000")
);