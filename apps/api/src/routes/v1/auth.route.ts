import { Router } from "express";
import { body } from "express-validator";
import { MerchantModel } from "@models/merchant.model";
import { authenticate } from "@middlewares/authentication";
import { validationError } from "@middlewares/validate";
import { register } from "@controllers/v1/auth/auth.register";
import { login } from "@controllers/v1/auth/auth.login";
import { logout } from "@controllers/v1/auth/auth.logout";

const router: Router = Router();

// Register Route
router.post(
  "/register",
  body("name").trim().notEmpty().withMessage("name is required"),
  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail()
    .custom(async (email) => {
      const merchant = await MerchantModel.exists({ email }).exec();
      if (merchant) {
        throw new Error("Email already in use");
      }
      return true;
    }),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long"),
  body("confirmPassword")
    .trim()
    .notEmpty()
    .withMessage("Confirm Password is required")
    .custom((confirmPassword, { req }) => {
      if (confirmPassword !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
  validationError,
  register,
);

// Login Route
router.post(
  "/login",
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long"),
  validationError,
  login,
);

// Logout Route
router.delete("/logout", authenticate, logout);

export default router;
