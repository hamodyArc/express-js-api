import { Router } from "express";
import { getAllProducts } from "../controllers/product.controllers";
import { createProduct } from "../controllers/product.controllers";
import { getProductById } from "../controllers/product.controllers";

const router = Router()

router.get("/product", getAllProducts)
router.get("/product/:id", getProductById)
router.post("/product", createProduct)

export default router
