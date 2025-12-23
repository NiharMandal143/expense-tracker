const express = require("express");
const router = express.Router();
const controller = require("../controllers/expenseController");

router.post("/", controller.addExpense);
router.get("/", controller.getExpenses);
router.get("/total", controller.getTotal);
router.get("/graph", controller.getGraph);
router.get("/daily", controller.getDailyExpense);
router.get("/monthly", controller.getMonthlyExpense);
router.get("/yearly", controller.getYearlyExpense);
router.get("/by-category", controller.getByCategory);
router.delete("/:id", controller.deleteExpense);


module.exports = router;
