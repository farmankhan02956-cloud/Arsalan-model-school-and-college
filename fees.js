const router = require("express").Router();
const db = require("../db");
const auth = require("../middleware/auth");

router.post("/", auth, (req, res) => {
  const { student_id, amount } = req.body;

  db.query("INSERT INTO fees (student_id,amount) VALUES (?,?)",
  [student_id, amount],
  (err) => {
    if (err) return res.send(err);
    res.send("Fee added");
  });
});

module.exports = router;
