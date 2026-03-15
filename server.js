const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Employee = require("./models/Employee");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/employees")
.then(()=>{
console.log("Database Connected");

app.listen(5000,()=>{
console.log("Server running on port 5000");
});

})
.catch(err => console.log(err));

app.post("/addEmployee", async (req, res) => {

  try {

    const emp = new Employee(req.body);

    await emp.save();

    res.json(emp);

  } catch (error) {

    res.status(500).send(error);

  }

});

app.get("/employees", async (req, res) => {

  try {

    const employees = await Employee.find();

    res.json(employees);

  } catch (error) {

    res.status(500).send(error);

  }

});

app.put("/updateEmployee/:id", async (req, res) => {

  try {

    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedEmployee);

  } catch (error) {

    res.status(500).send(error);

  }

});

app.delete("/deleteEmployee/:id", async (req, res) => {

  try {

    await Employee.findByIdAndDelete(req.params.id);

    res.send("Employee Deleted");

  } catch (error) {

    res.status(500).send(error);

  }

});