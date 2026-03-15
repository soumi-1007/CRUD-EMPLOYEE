const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({

empId:String,
name:String,
email:String,
phone:String,
gender:String,
department:String,
designation:String,
salary:Number,
joiningDate:String,
address:String

});

module.exports = mongoose.model("Employee",EmployeeSchema);