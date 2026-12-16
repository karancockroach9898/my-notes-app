const express = require("express");
const path = require("path");
const Database = require("better-sqlite3");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
const db = new Database(path.join(__dirname, "notes.db"));
db.exec(
  "CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL)",
);
app.get("/api/notes", (req, res) => {
  const notes = db.prepare("SELECT * FROM notes ORDER BY id DESC").all();
  res.json(notes);
});
app.post("/api/notes", (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim())
    return res.status(400).json({ error: "Note khali nahi ho sakta!" });
  const info = db
    .prepare("INSERT INTO notes (text) VALUES (?)")
    .run(text.trim());
  res.status(201).json({ id: info.lastInsertRowid, text: text.trim() });
});
app.delete("/api/notes/:id", (req, res) => {
  db.prepare("DELETE FROM notes WHERE id = ?").run(req.params.id);
  res.json({ message: "Note delete ho gaya!" });
});
app.listen(PORT, () => {
  console.log("Server chal raha hai: http://localhost:" + PORT);
});
