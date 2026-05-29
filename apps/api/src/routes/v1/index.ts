import { Router } from "express";
import authRoute from "./auth.route";
import merchantRoute from "./merchant.route";
import storeRoute from "./store.route";
import productRoute from "./product.route";
import themeRoute from "./theme.route";

const router: Router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "API is live",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    // docs
  });
});

router.use("/auth", authRoute);
router.use("/merchant", merchantRoute);
router.use("/store", storeRoute);
router.use("/product", productRoute);
router.use("/theme", themeRoute);
// router.use("/category", categoryRoute);
// router.use("/product-type", productTypeRoute);

export { router };
