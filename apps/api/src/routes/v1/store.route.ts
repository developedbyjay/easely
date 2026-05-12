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
import { deleteMerchantStore } from "@controllers/v1/store/delete-merchant-store";
import {
  getGenerationJobStatus,
  listGenerationJobs,
} from "@controllers/v1/store/get-generation-job-status";
import { getStoreAnalytics } from "@controllers/v1/store/get-store-analytics";

const router: Router = Router();

// Get all stores for a merchant
router.get("/get-all", authenticate, getMerchantStores);

// Get a specific store by ID
router.get(
  "/:identifier/get-by-id",
  authenticate,
  param("identifier").isMongoId().withMessage("Invalid store identifier"),
  validationError,
  getMerchantStore,
);

// Get a specific store by slug (public route, no authentication required)
router.get(
  "/:identifier/get-by-slug",
  param("identifier")
    .isLength({ min: 2, max: 100 })
    .withMessage("Store slug must be between 2 and 100 characters"),
  validationError,
  getMerchantStore,
);

// Change store status (draft/published)
router.patch(
  "/:storeId/status",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("status")
    .isIn(["draft", "published"])
    .withMessage("Status must be either draft or published"),
  validationError,
  changeStoreStatus,
);

// Update store theme configurations
router.patch(
  "/:storeId/theme",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("primaryColor")
    .isString()
    .withMessage("Primary color must be a string")
    .trim()
    .notEmpty()
    .withMessage("Primary color is required"),
  body("secondaryColor")
    .isString()
    .withMessage("Secondary color must be a string")
    .trim()
    .notEmpty()
    .withMessage("Secondary color is required"),
  body("accentColor")
    .isString()
    .withMessage("Accent color must be a string")
    .trim()
    .notEmpty()
    .withMessage("Accent color is required"),
  body("fontFamily")
    .isString()
    .withMessage("Font family must be a string")
    .trim()
    .notEmpty()
    .withMessage("Font family is required"),
  body("borderRadius")
    .isIn(["sm", "md", "lg"])
    .withMessage("Border radius must be one of: sm, md, lg"),
  validationError,
  updateStoreTheme,
);

// Update store hero section
router.patch(
  "/:storeId/hero",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("title")
    .isString()
    .withMessage("Title must be a string")
    .trim()
    .notEmpty()
    .withMessage("Title is required"),
  body("subtitle")
    .isString()
    .withMessage("Subtitle must be a string")
    .trim()
    .notEmpty()
    .withMessage("Subtitle is required"),
  body("ctaText")
    .isString()
    .withMessage("CTA text must be a string")
    .trim()
    .notEmpty()
    .withMessage("CTA text is required"),
  validationError,
  updateStoreHero,
);

// Update store template
router.patch(
  "/:storeId/template",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("templateKey")
    .isIn([
      "luxury-fashion",
      "beauty-modern",
      "minimal-tech",
      "organic-grocery",
      "home-furniture",
    ])
    .withMessage("Invalid template key"),
  validationError,
  updateStoreTemplate,
);

// Create a new store with product generation based on a prompt
router.post(
  "/create-store-from-prompt",
  authenticate,
  body("prompt")
    .isLength({ min: 10, max: 200 })
    .withMessage("Prompt must be between 10 and 200 characters"),
  validationError,
  generateStoreWithProduct,
);

// Delete a store and its associated products
router.delete(
  "/:storeId/delete",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  validationError,
  deleteMerchantStore,
);

// Get generation job status
router.get(
  "/generation/:jobId/status",
  authenticate,
  param("jobId").isMongoId().withMessage("Invalid job ID"),
  validationError,
  getGenerationJobStatus,
);

// List all generation jobs for a merchant
router.get("/generation/list/all", authenticate, listGenerationJobs);

// Get Store Analytics
router.get(
  "/:storeId/analytics",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  validationError,
  getStoreAnalytics
);

export default router;
