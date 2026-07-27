// const express = require("express");
// const mysql = require("mysql2");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Database Connection
// const db = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "Prashant@9452",      
//     database: "studentsdb"
// });

// // Connect Database
// db.connect((err) => {
//     if (err) {
//         console.log("Database Connection Failed");
//         console.log(err);
//     } else {
//         console.log("Database Connected");
//     }
// });

// //  CREATE 

// app.post("/add", (req, res) => {

//     const { name, age } = req.body;

//     const sql = "INSERT INTO students(name, age) VALUES (?, ?)";

//     db.query(sql, [name, age], (err, result) => {

//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.json({
//             message: "Student Added Successfully"
//         });

//     });

// });

// //  READ 

// app.get("/students", (req, res) => {

//     const sql = "SELECT * FROM students";

//     db.query(sql, (err, result) => {

//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.json(result);

//     });

// });

// //  UPDATE 

// app.put("/update/:id", (req, res) => {

//     const id = req.params.id;

//     const { name, age } = req.body;

//     const sql = "UPDATE students SET name=?, age=? WHERE id=?";

//     db.query(sql, [name, age, id], (err, result) => {

//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.json({
//             message: "Student Updated Successfully"
//         });

//     });

// });

// //  DELETE 

// app.delete("/delete/:id", (req, res) => {

//     const id = req.params.id;

//     const sql = "DELETE FROM students WHERE id=?";

//     db.query(sql, [id], (err, result) => {

//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.json({
//             message: "Student Deleted Successfully"
//         });

//     });

// });

// // Server

// app.listen(3000, () => {

//     console.log("Server Running on Port 3000");

// });

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Prashant@9452",      
    database: "company"
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("Database Connected");
    }
});

//  CREATE 

app.post("/add", (req, res) => {

    const { emp_name, age } = req.body;

    const sql = "INSERT INTO employees( emp_name, age) VALUES (?, ?)";

    db.query(sql, [emp_name, age], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "employees Added Successfully"
        });

    });

});

//  READ 

app.get("/employees", (req, res) => {

    const sql = "SELECT * FROM employees";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

//  UPDATE 

app.put("/update/:emp_id", (req, res) => {

    const id = req.params.emp_id;

    const { emp_name, age } = req.body;

    const sql = "UPDATE employees SET emp_name=?, age=? WHERE emp_id=?";

    db.query(sql, [emp_name, age, emp_id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "employees Updated Successfully"
        });

    });

});

//  DELETE 

app.delete("/delete/:emp_id", (req, res) => {

    const id = req.params.emp_id;

    const sql = "DELETE FROM employees WHERE id=?";

    db.query(sql, [emp_id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "employees Deleted Successfully"
        });

    });

});

// Server

app.listen(3000, () => {

    console.log("Server Running on Port 3000");

});