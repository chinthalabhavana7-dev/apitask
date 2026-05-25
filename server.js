const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "todo",
  port: process.env.DB_PORT || 3306
});

db.connect((err) => {
  if (err) {
    console.log("DB Connection Failed ");
    console.log(err);
  } else {
    console.log("MySQL Connected ");
  }
});
app.get("/tasks", (req, res) => {
  db.query(
    "SELECT * FROM todoItems",
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
});


app.get("/tasks/:id", (req, res) => {
  db.query(
    "SELECT * FROM todoItems WHERE ID = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.send(err    );
      if (result.length === 0) {
        return res.status(404).json({ message: "Task not found  kjsvhd" });
      } else {
        res.json(result[0]);
      }  
    }
  );
});



app.post("/tasks", (req, res) => {
  const { title } = req.body;
  db.query(
    "INSERT INTO todoItems(itemDescription, completed) VALUES(?, ?)",
    [title, 0],
    (err, result) => {
      if (err) return res.send(err);
      res.json({
        message: "Task Added Successfully as",
        task: {
          id: result.insertId,
          itemDescription: title,
          completed: 0
        }
      });
    }
  );
});
app.delete("/tasks/:id", (req, res) => {
  db.query(
    "DELETE FROM todoItems WHERE ID = ?",
    [req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.json({
        message: "Task Deleted Successfully"
      });
    }
  );
});
app.put("/tasks/:id/complete", (req, res) => {
  db.query(
    "UPDATE todoItems SET completed = 1 WHERE ID = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.send(err);
      res.json({
        message: "Task marked as completed"
      });
    }
  );
});
app.listen(3000, () => {
  console.log("Server running on port 3000 ");
});
