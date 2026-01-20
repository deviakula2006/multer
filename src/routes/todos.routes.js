import express from "express";
import fs from "fs";
import path from "path";

const router = express.Router();
const dbPath = path.resolve("src/db.json");

const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

// POST /todos/add
router.post("/add", (req, res) => {
  const db = readDB();
  const newTodo = { id: Date.now(), ...req.body };
  db.todos.push(newTodo);
  writeDB(db);
  res.status(201).json(newTodo);
});

// GET /todos
router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.todos);
});

// GET /todos/:todoId
router.get("/:todoId", (req, res) => {
  const db = readDB();
  const todo = db.todos.find(
    (t) => t.id === Number(req.params.todoId)
  );
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  res.status(200).json(todo);
});

// PUT /todos/update/:todoId
router.put("/update/:todoId", (req, res) => {
  const db = readDB();
  const index = db.todos.findIndex(
    (t) => t.id === Number(req.params.todoId)
  );
  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }
  db.todos[index] = { ...db.todos[index], ...req.body };
  writeDB(db);
  res.status(200).json(db.todos[index]);
});

// DELETE /todos/delete/:todoId
router.delete("/delete/:todoId", (req, res) => {
  const db = readDB();
  const filtered = db.todos.filter(
    (t) => t.id !== Number(req.params.todoId)
  );
  if (filtered.length === db.todos.length) {
    return res.status(404).json({ error: "Todo not found" });
  }
  db.todos = filtered;
  writeDB(db);
  res.status(200).json({ message: "Todo deleted successfully" });
});

export default router;
