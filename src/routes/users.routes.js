import express from "express";
import fs from "fs";
import path from "path";
import cloudinary from "../config/cloudinary.config.js";
import { upload } from "../middleware/upload.middleware.js";
import { uniqueEmail } from "../middleware/uniqueEmail.middleware.js";

const router = express.Router();
const dbPath = path.resolve("src/db.json");

const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.post(
  "/signup",
  upload.single("profile"),
  uniqueEmail,
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Profile image required" });
      }

      const result = await cloudinary.uploader.upload(req.file.path);

      const db = readDB();

      const newUser = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        profilePic: result.secure_url,
      };

      db.users.push(newUser);
      writeDB(db);

      res.status(201).json({
        message: "User registered successfully",
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          profilePic: newUser.profilePic,
        },
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
