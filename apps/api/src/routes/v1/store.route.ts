import { Router } from "express";
import { authenticate } from "@middlewares/authentication";
import { getMerchantStores } from "@controllers/v1/store/get-merchant-stores";
import { getMerchantStore } from "@controllers/v1/store/get-merchant-store";
import { body, param } from "express-validator";
import { validationError } from "@middlewares/validate";
import { changeStoreStatus } from "@controllers/v1/store/update-store-status";
import { generateStoreWithProduct } from "@controllers/v1/store/create-merchant-store";
import {
  updateStoreHero,
  updateStoreTemplate,
  updateStoreTheme,
} from "@controllers/v1/store/update-store-configs";

const router: Router = Router();

// Get all stores for a merchant
router.get("/get-all", authenticate, getMerchantStores);

// Get a specific store by ID
router.get(
  "/:identifier/get-by-id",
  authenticate,
  param("identifier").isMongoId(),
  validationError,
  getMerchantStore,
);

// Get a specific store by slug (public route, no authentication required)
router.get(
  "/:identifier/get-by-slug",
  param("identifier").isLength({ min: 2, max: 100 }),
  validationError,
  getMerchantStore,
);

// Change store status (draft/published)
router.patch(
  "/:storeId/status",
  authenticate,
  param("storeId").isMongoId(),
  body("status").isIn(["draft", "published"]),
  validationError,
  changeStoreStatus,
);

// Update store theme configurations
router.patch(
  "/:storeId/theme",
  authenticate,
  param("storeId").isMongoId(),
  body("primaryColor").isString().trim().notEmpty(),
  body("secondaryColor").isString().trim().notEmpty(),
  body("accentColor").isString().trim().notEmpty(),
  body("fontFamily").isString().trim().notEmpty(),
  body("borderRadius").isIn(["sm", "md", "lg"]),
  validationError,
  updateStoreTheme,
);

// Update store hero section
router.patch(
  "/:storeId/hero",
  authenticate,
  param("storeId").isMongoId(),
  body("title").isString().trim().notEmpty(),
  body("subtitle").isString().trim().notEmpty(),
  body("ctaText").isString().trim().notEmpty(),
  validationError,
  updateStoreHero,
);

// Update store template
router.patch(
  "/:storeId/template",
  authenticate,
  param("storeId").isMongoId(),
  body("templateKey").isIn([
    "luxury-fashion",
    "beauty-modern",
    "minimal-tech",
    "organic-grocery",
    "home-furniture",
  ]),
  validationError,
  updateStoreTemplate,
);

// Create a new store with product generation based on a prompt
router.post(
  "/create-store-from-prompt",
  authenticate,
  body("prompt").isLength({ min: 10, max: 200 }),
  validationError,
  generateStoreWithProduct,
);
export default router;
