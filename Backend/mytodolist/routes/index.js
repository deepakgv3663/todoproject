var express = require("express");
var router = express.Router();
const db = require("../dbconnect");


router.get("/tasks", (req, res) => {
  db.query("SELECT * FROM details ORDER BY id ASC", (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
});


router.post("/tasks", (req, res) => {
  const { text, completed, dateTime } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Task text required" });
  }

  const safeCompleted = completed ?? false;
  const safeDateTime = dateTime ?? new Date();

  db.query(
    "INSERT INTO details (text, completed, dateTime) VALUES (?, ?, ?)",
    [text, safeCompleted, safeDateTime],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        id: result.insertId,
        text,
        completed: safeCompleted,
        dateTime: safeDateTime,
      });
    }
  );
});


router.put("/tasks/:id", (req, res) => {
  const { text, completed, dateTime } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Task text required" });
  }

  db.query(
    "UPDATE details SET text=?, completed=?, dateTime=? WHERE id=?",
    [text, completed, dateTime, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Task not found" });
      }

      res.json({ message: "Updated successfully" });
    }
  );
});


router.delete("/tasks/:id", (req, res) => {
  db.query(
    "DELETE FROM details WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Task not found" });
      }

      res.json({ message: "Deleted successfully" });
    }
  );
});

module.exports = router;