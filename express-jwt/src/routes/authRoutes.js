import express from "express";
import { register, login } from "../controller/authController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", auth, (req, res) => {
  res.json({ message: "Authorized User", user: req.user });
});

export default router;
