import fs from "fs";
import path from "path";

const dbPath = path.resolve("src/db.json");

export const uniqueEmail = (req, res, next) => {
  const { email } = req.body;
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

  const exists = db.users.find((u) => u.email === email);

  if (exists) {
    return res.status(409).json({ error: "Email already exists" });
  }

  next();
};
