import { Router } from "express";
import { param, body } from "express-validator";
import { authenticate } from "@middlewares/authentication";
import { validationError } from "@middlewares/validate";
import { getStoreProducts } from "@controllers/v1/product/get-store-products";
import { getStoreProduct } from "@controllers/v1/product/get-store-product";
import { deleteStoreProduct } from "@controllers/v1/product/delete-store-product";
import { updateStoreProduct } from "@controllers/v1/product/update-store-product";
import { createStoreProduct } from "@controllers/v1/product/create-store-product";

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
  body("images")
    .optional()
    .isArray()
    .withMessage("Images must be an array of strings"),
  body("stock").optional().isNumeric().withMessage("Stock must be a number"),
  body("badge")
    .optional()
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
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("name").isString().withMessage("Name is required"),
  body("description").isString().withMessage("Description is required"),
  body("price").isNumeric().withMessage("Price must be a number"),
  body("category").isString().withMessage("Category is required"),
  body("productType").isString().withMessage("Product type is required"),
  body("images")
    .isArray({ min: 1 })
    .withMessage("Images must be an array of strings"),
  body("stock").isNumeric().withMessage("Stock must be a number"),
  body("badge")
    .optional()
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
