const express = require("express");

const app = express();

// JSON Middleware
app.use(express.json());

// Request Middleware
app.use((req, res, next) => {
  console.log("Request Method:", req.method);
  console.log("Request URL:", req.url);

  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to DineFlow!");
});

app.get("/orders", (req, res) => {
  res.send("DineFlow Orders Page");
});

app.get("/reservations", (req, res) => {
  res.send("DineFlow Reservations Page");
});

app.get("/contact", (req, res) => {
  res.send("DineFlow Contact Page");
});

app.listen(5000, () => {
  console.log("DineFlow Server running on port 5000");
});