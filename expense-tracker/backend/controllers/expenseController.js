const Expense = require("../models/Expense");

// ADD
exports.addExpense = async (req, res) => {
  const expense = await Expense.create(req.body);
  res.json(expense);
};

// ALL
exports.getExpenses = async (req, res) => {
  const expenses = await Expense.find().sort({ date: -1 });
  res.json(expenses);
};

// TOTAL
// exports.getTotal = async (req, res) => {
//   const result = await Expense.aggregate([
//     { $group: { _id: null, total: { $sum: "$amount" } } }
//   ]);
//   res.json({ total: result[0]?.total || 0 });
// };

exports.getTotal = async (req, res) => {
  const result = await Expense.aggregate([
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);
  res.json({ total: result[0]?.total || 0 });
};

//get daily expense
exports.getDailyExpense = async (req, res) => {
  const date = new Date(req.query.date);

  const result = await Expense.aggregate([
    {
      $match: {
        date: {
          $gte: date,
          $lt: new Date(date.getTime() + 24 * 60 * 60 * 1000)
        }
      }
    },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);

  res.json({ total: result[0]?.total || 0 });
};

//get monthly expense
exports.getMonthlyExpense = async (req, res) => {
  const { month, year } = req.query;

  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);

  const result = await Expense.aggregate([
    {
      $match: {
        date: { $gte: start, $lt: end }
      }
    },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);

  res.json({ total: result[0]?.total || 0 });
};

//get yearly expense
exports.getYearlyExpense = async (req, res) => {
  const year = req.query.year;

  const start = new Date(year, 0, 1);
  const end = new Date(Number(year) + 1, 0, 1);

  const result = await Expense.aggregate([
    {
      $match: {
        date: { $gte: start, $lt: end }
      }
    },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);

  res.json({ total: result[0]?.total || 0 });
};

//get expense by category
exports.getByCategory = async (req, res) => {
  const result = await Expense.aggregate([
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    },
    { $sort: { total: -1 } }
  ]);

  res.json(result);
};

exports.deleteExpense = async (req, res) => {
  const { id } = req.params;

  const deleted = await Expense.findByIdAndDelete(id);

  if (!deleted) {
    return res.status(404).json({ message: "Expense not found" });
  }

  res.json({ message: "Expense deleted successfully" });
};

// GRAPH
exports.getGraph = async (req, res) => {
  const data = await Expense.aggregate([
    { $group: { _id: "$date", total: { $sum: "$amount" } } },
    { $sort: { _id: 1 } }
  ]);
  res.json(data);
};
