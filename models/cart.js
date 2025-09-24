import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product", // نفس اسم الموديل بتاع المنتج
        required: true,
      },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true }, // لازم تخزن السعر هنا
      subTotal: { type: Number, required: true },
    },
  ],
  totalAmount: { type: Number, required: true }, // هنا لازم يبقى رقم
});

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
