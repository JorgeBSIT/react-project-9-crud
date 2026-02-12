import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
const PORT = 8800;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL");
});

//READ
app.get("/student", (req, res) => {
  const sql = "SELECT * FROM student";

  db.query(sql, (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(data);
  });
});

//CREATE
app.post("/create", (req, res) => {
  const sql = "INSERT INTO student (`name`, `course`, `email`, `phone`) VALUES (?, ?, ?, ?)";
  const values = [
    req.body.name,
    req.body.course,
    req.body.email,
    req.body.phone
  ]

  db.query(sql, values, (err, data) => {
    if(err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json("Student has been created successsfully.");
  });
});

//READ SPECIFIC DATA/RECORD
app.get("/read/:id", (req, res) => {
  const sql = "SELECT * FROM student WHERE id = ?";
  const id = req.params.id;

  db.query(sql, [id], (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(data[0]);
  });
});

//UPDATE
app.put("/update/:id", (req, res) => {
  const sql = `
    UPDATE student 
    SET name = ?, course = ?, email = ?, phone = ?
    WHERE id = ?
  `;

  const values = [
    req.body.name,
    req.body.course,
    req.body.email,
    req.body.phone,
    req.params.id
  ];

  db.query(sql, values, (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json("Student updated successfully");
  });
});

//DELETE
app.delete("/delete/:id", (req, res) => {
  const sql = "DELETE FROM student WHERE id = ?";

  db.query(sql, [req.params.id], (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json("Student deleted successfully");
  });
});

//LISTEN
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});