import express from "express";
import { createCart, updateCart, getCart } from "../controller/cart.js";
import auth from '../midlleware/auth.js';

const router = express.Router();

router.post("/", auth, createCart);
router.get("/my-cart", auth, getCart); 
router.put("/:id", auth, updateCart);

export default router;