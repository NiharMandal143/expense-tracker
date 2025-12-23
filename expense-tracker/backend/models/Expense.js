const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  title: String,
  category: String,
  amount: Number,
  date: {
    type: Date,
    required: true
  },
  notes: String
}, { timestamps: true });

module.exports = mongoose.model("Expense", expenseSchema);
