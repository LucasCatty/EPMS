const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema({
  grossSalary: Number,
  totalDeduction: Number,
  netSalary: Number,
  month: String,
  employeeNumber: String,
  departmentCode: String
});

module.exports = mongoose.model("Salary", salarySchema);