import express from 'express'
import { getAllOrders,createOrder } from '../controller/order.js';

const router=express.Router();

router.route('/').get(getAllOrders).post(createOrder);

export default router