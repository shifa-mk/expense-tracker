import express from "express";
import { login, logout, register, setBudget } from "../controllers/user.cont.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/budget").put(isAuthenticated, setBudget);

export default router;
