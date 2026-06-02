const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

const SECRET = "garage_secret_key";

// DATABASE
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "EPMS"
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Database connected");
  }
});


// HOME
app.get("/", (req, res) => {
  res.send("API WORKING");
});


// REGISTER
app.post("/register", async (req, res) => {

  const { name, password } = req.body;

  if (!name || !password) {
    return res.json({
      message: "Fill all fields"
    });
  }

  try {

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // INSERT USER
    const sql =
      "INSERT INTO users(name,password) VALUES(?,?)";

    db.query(sql, [name, hashedPassword], (err, result) => {

      if (err) {
        console.log(err);

        return res.json({
          message: "Registration failed"
        });
      }

      return res.json({
        message: "Registered successfully"
      });

    });

  } catch (error) {

    console.log(error);

    return res.json({
      message: "Server error"
    });

  }

});


app.post("/login", (req, res) => {

  const { name, password } = req.body;

  console.log(req.body);

  const sql = "SELECT * FROM users WHERE name=?";

  db.query(sql, [name], async (err, result) => {

    if (err) {
      console.log(err);

      return res.json({
        message: "Database error"
      });
    }

    // CHECK USER
    if (result.length === 0) {

      return res.json({
        message: "User not found"
      });

    }

    const user = result[0];

    console.log(user);

    // CHECK PASSWORD
    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {

      return res.json({
        message: "Wrong password"
      });

    }

    const token = jwt.sign({ id: user.id, name: user.name }, SECRET, { expiresIn: "1d" });

    return res.json({
      message: "Login successful",
      token,
      user: { id: user.id, name: user.name }
    });

  });

});

app.post("/addEmployee", (req, res) => {

  const {
    name,
    position,
    address,
    telephone,
    gender,
    hireddate
  } = req.body;

  console.log(req.body);

  const sql = `
    INSERT INTO Employee
    (name, position, address, telephone, gender, hireddate)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      position,
      address,
      telephone,
      gender,
      hireddate
    ],
    (err, result) => {

      if (err) {

        console.log(err);

        return res.json({
          message: "Employee not added"
        });

      }

      return res.json({
        message: "Employee added successfully"
      });

    }
  );

});
//get employees
app.get("/employee", (req, res) => {
  db.query("SELECT * FROM Employee", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});
// ADD DEPARTMENT
app.post("/department", (req, res) => {
  const { code, name } = req.body;

  const sql = "INSERT INTO department (code, name) VALUES (?, ?)";
  db.query(sql, [code, name], (err, result) => {
    if (err) return res.json(err);
    return res.json({ message: "Department added successfully" });
  });
});
//get all departments
app.get("/department", (req, res) => {
  const sql = "SELECT * FROM department";
  db.query(sql, (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});
app.post("/salary", (req, res) => {
  const { grossSalary, deduction, payDate } = req.body;

  const netSalary = grossSalary - deduction;

  const sql =
    "INSERT INTO salary (grossSalary, deduction, netSalary, payDate) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [grossSalary, deduction, netSalary, payDate],
    (err, result) => {
      if (err) return res.json(err);
      return res.json({ message: "Salary added successfully" });
    }
  );
});
app.get("/salary", (req, res) => {
  const sql = "SELECT * FROM salary";

  db.query(sql, (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});
//logout
app.post("/logout", (req, res) => {
  // Invalidate the user's session or token here
  return res.json({ message: "Logged out successfully" });
});
app.get("/report/all", (req, res) => {
  db.query("SELECT * FROM employee", (err1, employees) => {
    if (err1) return res.json(err1);

    db.query("SELECT * FROM department", (err2, departments) => {
      if (err2) return res.json(err2);

      db.query("SELECT * FROM salary", (err3, salaries) => {
        if (err3) return res.json(err3);

        res.json({
          employees: employees,
          departments: departments,
          salaries: salaries
        });
      });
    });
  });
});

// SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});