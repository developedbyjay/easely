import { Router } from "express";
import { authenticate } from "@middlewares/authentication";
import { getMerchantStores } from "@controllers/v1/store/get-merchant-stores";
import { getMerchantStore } from "@controllers/v1/store/get-merchant-store";
import { body, param } from "express-validator";
import { validationError } from "@middlewares/validate";
import { changeStoreStatus } from "@controllers/v1/store/store.change-status";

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
export default router;
