const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "student"
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:");
    console.error(err.message);
    process.exit(1);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = db;