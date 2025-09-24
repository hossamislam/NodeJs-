import express from 'express';
import { createProduct, deleteProduct, EditProduct, getAllProducts } from '../controller/products.js';
import upload from '../midlleware/upload.js';
const router=express.Router()
router.route('/').post(createProduct).get(getAllProducts);
router.route('/:id').put(EditProduct).delete(deleteProduct)

router.post("/", upload.single("photo"), createProduct);

export default router