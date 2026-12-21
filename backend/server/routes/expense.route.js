import express from "express";
import {
  addExpense,
  deleteExpense,
  getExpenses,
  getSummary,
  updateExpense,
} from "../controllers/expense.cont.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.use(isAuthenticated); // every expense route needs a logged-in user

router.route("/").get(getExpenses).post(addExpense);
router.route("/summary").get(getSummary); // keep above "/:id"
router.route("/:id").put(updateExpense).delete(deleteExpense);

export default router;
