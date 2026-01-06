const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors()); 
app.use(express.json());

app.get("/tasks", async (req, res) => {
  const result = await pool.query("SELECT * FROM tasks");
  res.json(result.rows);
});

app.post("/tasks", async (req, res) => {
  const { title } = req.body;
  await pool.query("INSERT INTO tasks (title) VALUES ($1)", [title]);
  res.send("Task added successfully");
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
