import { Router } from "express";
import { authenticate } from "@middlewares/authentication";
import {
  getMerchantStores,
  getMerchantStore,
  changeStoreStatus,
  generateStoreWithProduct,
  updateStoreHero,
  updateStoreContent,
  updateStoreCustomTemplate,
  updateStoreTemplate,
  updateStoreTheme,
  deleteMerchantStore,
  getGenerationJobStatus,
  listGenerationJobs,
  getStoreAnalytics,
} from "@controllers/v1/store";
import { body, param } from "express-validator";
import { validationError } from "@middlewares/validate";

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
      "custom",
    ])
    .withMessage("Invalid template key"),
  validationError,
  updateStoreTemplate,
);

router.patch(
  "/:storeId/content",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("content").isObject().withMessage("Content is required"),
  body("content.featuredProductsEyebrow").optional().isString().trim(),
  body("content.featuredProductsTitle").optional().isString().trim(),
  body("content.categoriesEyebrow").optional().isString().trim(),
  body("content.categoriesFeatures")
    .optional()
    .isArray({ min: 1 })
    .withMessage("At least one category feature is required"),
  body("content.categoriesFeatures.*.title").optional().isString().trim(),
  body("content.categoriesFeatures.*.description").optional().isString().trim(),
  body("content.testimonialsEyebrow").optional().isString().trim(),
  body("content.testimonialsTitle").optional().isString().trim(),
  body("content.newsletterTitle").optional().isString().trim(),
  body("content.faqEyebrow").optional().isString().trim(),
  body("content.faqTitle").optional().isString().trim(),
  validationError,
  updateStoreContent,
);

router.patch(
  "/:storeId/custom-template",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body("customTemplate").isObject().withMessage("Custom template is required"),
  body("customTemplate.name")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Template name is required"),
  body("customTemplate.description")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Template description is required"),
  body("customTemplate.hero.title")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Hero title is required"),
  body("customTemplate.hero.subtitle")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Hero subtitle is required"),
  body("customTemplate.hero.ctaText")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Hero CTA text is required"),
  body("customTemplate.theme.primaryColor")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Primary color is required"),
  body("customTemplate.theme.secondaryColor")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Secondary color is required"),
  body("customTemplate.theme.accentColor")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Accent color is required"),
  body("customTemplate.theme.fontFamily")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Font family is required"),
  body("customTemplate.theme.borderRadius")
    .isIn(["sm", "md", "lg"])
    .withMessage("Border radius must be one of: sm, md, lg"),
  body("customTemplate.content")
    .optional()
    .isObject()
    .withMessage("Custom template content must be an object"),
  body("customTemplate.content.featuredProductsEyebrow")
    .optional()
    .isString()
    .trim(),
  body("customTemplate.content.featuredProductsTitle")
    .optional()
    .isString()
    .trim(),
  body("customTemplate.content.categoriesEyebrow").optional().isString().trim(),
  body("customTemplate.content.categoriesFeatures")
    .optional()
    .isArray({ min: 1 })
    .withMessage("At least one category feature is required"),
  body("customTemplate.content.categoriesFeatures.*.title")
    .optional()
    .isString()
    .trim(),
  body("customTemplate.content.categoriesFeatures.*.description")
    .optional()
    .isString()
    .trim(),
  body("customTemplate.content.testimonialsEyebrow")
    .optional()
    .isString()
    .trim(),
  body("customTemplate.content.testimonialsTitle").optional().isString().trim(),
  body("customTemplate.content.newsletterTitle").optional().isString().trim(),
  body("customTemplate.content.faqEyebrow").optional().isString().trim(),
  body("customTemplate.content.faqTitle").optional().isString().trim(),
  body("customTemplate.layout.sections")
    .isArray({ min: 1 })
    .withMessage("At least one section is required"),
  body("customTemplate.layout.templateStyle")
    .optional()
    .isIn(["editorial", "split", "gallery"])
    .withMessage("Invalid template style"),
  body("customTemplate.layout.productCardStyle")
    .isIn(["minimal", "classic", "premium"])
    .withMessage("Invalid product card style"),
  validationError,
  updateStoreCustomTemplate,
);

// Create a new store with product generation based on a prompt
router.post(
  "/create-store-from-prompt",
  authenticate,
  body("prompt")
    .notEmpty()
    .withMessage("Prompt is required")
    .custom((value) => {
      const wordCount = value.trim().split(/\s+/).length;
      if (wordCount > 200) {
        throw new Error("Prompt must be at most 200 words long");
      }
      return true;
    }),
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
  getStoreAnalytics,
);

export default router;
