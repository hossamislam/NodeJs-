import orderModel from "../models/order.js";

let createOrder=async(req,res)=>{
     try {
    let newOrder = await orderModel.create({
      user: req.body.user, 
      products: req.body.products, 
      paymentmethod: req.body.paymentmethod,
    });

    res.status(201).json({ data: newOrder });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

let getAllOrders=async(req,res)=>{
  let orders=await orderModel.find();
  res.status(200).json({data:orders})
}
export {createOrder,getAllOrders}