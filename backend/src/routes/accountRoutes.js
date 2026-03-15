import express from "express";
import authenticate from "../middlewares/authMiddleware.js";
import {
  getBalance,
  transferMoney,
  getStatement,
  getUsers,
} from "../controllers/accountController.js";

const router = express.Router();

router.get("/balance", authenticate, getBalance);
router.get("/users", authenticate, getUsers);
router.post("/transfer", authenticate, transferMoney);
router.get("/statement", authenticate, getStatement);

export default router;
