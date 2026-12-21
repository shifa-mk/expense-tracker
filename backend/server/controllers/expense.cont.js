import mongoose from "mongoose";
import { Expense, CATEGORIES } from "../models/expense.model.js";
import { User } from "../models/user.model.js";

// Returns an error message, or null when the input is valid.
const validateExpense = ({ amount, category, date }) => {
  if (amount === undefined || !category || !date) {
    return "Amount, category and date are required";
  }
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
    return "Amount must be a positive number";
  }
  if (!CATEGORIES.includes(category)) {
    return `Category must be one of: ${CATEGORIES.join(", ")}`;
  }
  if (Number.isNaN(new Date(date).getTime())) {
    return "Enter a valid date";
  }
  return null;
};

// "2026-12" -> { start: 1 Dec 2026, end: 1 Jan 2027 }
const monthRange = (month) => {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month || "")) return null;
  const [year, m] = month.split("-").map(Number);
  return { start: new Date(Date.UTC(year, m - 1, 1)), end: new Date(Date.UTC(year, m, 1)) };
};

export const addExpense = async (req, res, next) => {
  try {
    const error = validateExpense(req.body);
    if (error) return res.status(400).json({ success: false, message: error });

    const { amount, category, date, note } = req.body;
    const expense = await Expense.create({ user: req.id, amount: Number(amount), category, date, note });

    return res.status(201).json({ success: true, message: "Expense added", expense });
  } catch (err) {
    next(err);
  }
};

export const getExpenses = async (req, res, next) => {
  try {
    const { category, month } = req.query;
    const filter = { user: req.id };

    if (category) {
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({ success: false, message: "Invalid category" });
      }
      filter.category = category;
    }
    if (month) {
      const range = monthRange(month);
      if (!range) return res.status(400).json({ success: false, message: "Month must look like 2026-12" });
      filter.date = { $gte: range.start, $lt: range.end };
    }

    const expenses = await Expense.find(filter).sort({ date: -1 });
    return res.status(200).json({ success: true, count: expenses.length, expenses });
  } catch (err) {
    next(err);
  }
};

export const updateExpense = async (req, res, next) => {
  try {
    const error = validateExpense(req.body);
    if (error) return res.status(400).json({ success: false, message: error });

    const { amount, category, date, note } = req.body;
    // Filtering by user means nobody can edit someone else's expense.
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user: req.id },
      { amount: Number(amount), category, date, note },
      { new: true, runValidators: true }
    );
    if (!expense) return res.status(404).json({ success: false, message: "Expense not found" });

    return res.status(200).json({ success: true, message: "Expense updated", expense });
  } catch (err) {
    next(err);
  }
};

export const deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.id });
    if (!expense) return res.status(404).json({ success: false, message: "Expense not found" });

    return res.status(200).json({ success: true, message: "Expense deleted" });
  } catch (err) {
    next(err);
  }
};

export const getSummary = async (req, res, next) => {
  try {
    const range = monthRange(req.query.month);
    if (!range) return res.status(400).json({ success: false, message: "Month must look like 2026-12" });

    const byCategory = await Expense.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.id),
          date: { $gte: range.start, $lt: range.end },
        },
      },
      { $group: { _id: "$category", total: { $sum: "$amount" }, count: { $sum: 1 } } },
      { $sort: { total: -1 } },
    ]);

    const total = byCategory.reduce((sum, c) => sum + c.total, 0);
    const user = await User.findById(req.id).select("monthlyBudget");
    const budget = user?.monthlyBudget || 0;

    return res.status(200).json({
      success: true,
      month: req.query.month,
      total,
      budget,
      overBudget: budget > 0 && total > budget,
      byCategory: byCategory.map((c) => ({ category: c._id, total: c.total, count: c.count })),
    });
  } catch (err) {
    next(err);
  }
};
