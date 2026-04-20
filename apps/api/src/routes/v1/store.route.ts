import { Router } from "express";
import { authenticate } from "@middlewares/authentication";
import { getMerchantStores } from "@controllers/v1/store/get-merchant-stores";
import { getMerchantStore } from "@controllers/v1/store/get-merchant-store";
import { body } from "express-validator";
import { validationError } from "@middlewares/validate";

const router: Router = Router();

// Get all stores for a merchant
router.get("/get-all", authenticate, getMerchantStores);

// Get a specific store by ID
router.get(
  "/:identifier/get-by-id",
  authenticate,
  body("identifier").isMongoId(),
  validationError,
  getMerchantStore,
);

// Get a specific store by slug (public route, no authentication required)
router.get(
  "/:identifier/get-by-slug",
  body("identifier").isLength({ min: 2, max: 100 }),
  validationError,
  getMerchantStore,
);

export default router;
