const router = require("express").Router();
const db = require("../db");
const auth = require("../middleware/auth");

router.post("/", auth, (req, res) => {
  const { name, class: cls } = req.body;

  db.query("INSERT INTO students (name,class) VALUES (?,?)",
  [name, cls],
  (err) => {
    if (err) return res.send(err);
    res.send("Student added");
  });
});

router.get("/", auth, (req, res) => {
  db.query("SELECT * FROM students", (err, data) => {
    res.json(data);
  });
});

module.exports = router;
