import express from "express";
import fs from "fs";
import path from "path";

const router = express.Router();
const dbPath = path.resolve("src/db.json");

const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

// POST /users/add
router.post("/add", (req, res) => {
  const db = readDB();
  const newUser = { id: Date.now(), ...req.body };
  db.users.push(newUser);
  writeDB(db);
  res.status(201).json(newUser);
});

// GET /users
router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.users);
});

// GET /users/:userId
router.get("/:userId", (req, res) => {
  const db = readDB();
  const user = db.users.find(
    (u) => u.id === Number(req.params.userId)
  );
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
});

// PUT /users/update/:userId
router.put("/update/:userId", (req, res) => {
  const db = readDB();
  const index = db.users.findIndex(
    (u) => u.id === Number(req.params.userId)
  );
  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  db.users[index] = { ...db.users[index], ...req.body };
  writeDB(db);
  res.status(200).json(db.users[index]);
});

// DELETE /users/delete/:userId
router.delete("/delete/:userId", (req, res) => {
  const db = readDB();
  const filtered = db.users.filter(
    (u) => u.id !== Number(req.params.userId)
  );
  if (filtered.length === db.users.length) {
    return res.status(404).json({ error: "User not found" });
  }
  db.users = filtered;
  writeDB(db);
  res.status(200).json({ message: "User deleted successfully" });
});

export default router;
