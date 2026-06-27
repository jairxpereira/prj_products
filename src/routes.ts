import { Router } from "express";
import * as PlayerController from "./controllers/products-controller";

const router = Router();

router.get("/products", PlayerController.getProduct);
router.post("/products", PlayerController.postProduct);
router.delete("/products/:id", PlayerController.deleteProduct);

router.patch("/products/:id", PlayerController.updateProduct);

router.get("/products/:id", PlayerController.getProductById);

export default router;

