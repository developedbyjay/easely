import { Router } from "express";
import { param, body } from "express-validator";
import { authenticate } from "@middlewares/authentication";
import { validationError } from "@middlewares/validate";
import {
  getStoreProducts,
  getStoreProduct,
  deleteStoreProduct,
  updateStoreProduct,
  createStoreProduct,
} from "@controllers/v1/product";
import { fields, resizeMultipleImages } from "@utils/file-service";

const normalizeBadgeField = (value: unknown) => {
  if (Array.isArray(value)) {
    return value.map((badge) => String(badge).trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value.split(",").length > 1
      ? value
          .split(",")
          .map((badge) => badge.trim())
          .filter(Boolean)
      : [value.trim()];
  }

  return value;
};

const router: Router = Router();

// Get all products for a store
router.get(
  "/:storeId/get-all",
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  validationError,
  getStoreProducts,
);

// Get a specific product by ID
router.get(
  "/:productId/get-by-id",
  param("productId").isMongoId().withMessage("Invalid product ID"),
  validationError,
  getStoreProduct,
);

// Delete a specific product by ID
router.delete(
  "/:productId/store/:storeId/delete",
  authenticate,
  param("productId").isMongoId().withMessage("Invalid product ID"),
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  validationError,
  deleteStoreProduct,
);

// Update a specific product by ID
router.patch(
  "/:productId/store/:storeId/update",
  authenticate,
  fields([{ name: "images", maxCount: 2 }]),
  resizeMultipleImages,
  param("productId").isMongoId().withMessage("Invalid product ID"),
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("name").optional().isString().withMessage("Name must be a string"),
  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),
  body("price").optional().isNumeric().withMessage("Price must be a number"),
  body("category")
    .optional()
    .isString()
    .withMessage("Category must be a string"),
  body("productType")
    .optional()
    .isString()
    .withMessage("Product type must be a string"),
  body("stock").optional().isNumeric().withMessage("Stock must be a number"),
  body("badge")
    .optional()
    .customSanitizer(normalizeBadgeField)
    .isArray()
    .withMessage("Badge must be an array of strings"),
  body("currency")
    .optional()
    .isString()
    .withMessage("Currency must be a string"),
  body("isCustomProduct")
    .optional()
    .isBoolean()
    .withMessage("isCustomProduct must be a boolean"),
  validationError,
  updateStoreProduct,
);

// Create a new product for a store
router.post(
  "/:storeId/create",
  authenticate,
  fields([{ name: "images", maxCount: 2 }]),
  resizeMultipleImages,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("name").isString().withMessage("Name is required"),
  body("description").isString().withMessage("Description is required"),
  body("price").isNumeric().withMessage("Price must be a number"),
  body("category").isString().withMessage("Category is required"),
  body("productType").isString().withMessage("Product type is required"),
  body("stock").isNumeric().withMessage("Stock must be a number"),
  body("badge")
    .optional()
    .customSanitizer(normalizeBadgeField)
    .isArray()
    .withMessage("Badge must be an array of strings"),
  body("currency")
    .optional()
    .isString()
    .withMessage("Currency must be a string"),
  body("isCustomProduct")
    .optional()
    .isBoolean()
    .withMessage("isCustomProduct must be a boolean"),
  validationError,
  createStoreProduct,
);

export default router;
