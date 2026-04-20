import { Router } from "express";
import { merchantProfile } from "@controllers/v1/merchant/merchant.profile";
import { authenticate } from "@middlewares/authentication";

const router: Router = Router();

router.get("/profile", authenticate, merchantProfile);

export default router;
