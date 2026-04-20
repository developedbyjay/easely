import { Router } from "express";
import authRoute from "./auth.route";
import merchantRoute from "./merchant.route";
// import categoryRoute from "@src/routes/v1/category.route";
// import productRoute from "@src/routes/v1/product/product.route";
// import productTypeRoute from "@src/routes/v1/product/product-type.route";
// import storeRoute from "@src/routes/v1/store/store.route";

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
// router.use("/category", categoryRoute);
// router.use("/product", productRoute);
// router.use("/product-type", productTypeRoute);
// router.use("/store", storeRoute);

export { router };
