import { Router } from "express";
import { param } from "express-validator";
import { authenticate } from "@middlewares/authentication";
import { validationError } from "@middlewares/validate";
import { getStoreProducts } from "@controllers/v1/product/get-store-products";
import { getStoreProduct } from "@controllers/v1/product/get-store-product";
import { deleteStoreProduct } from "@controllers/v1/product/delete-store-product";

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
  "/:productId/:storeId/delete",
  authenticate,
  param("productId").isMongoId().withMessage("Invalid product ID"),
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  validationError,
  deleteStoreProduct,
);

export default router;
