import Cart from "../models/cart.js";
import Product from "../models/products.js";

// Create cart
export const createCart = async (req, res) => {
  try {
    const { items } = req.body;

    // Check if user already has an active cart
    const existingCart = await Cart.findOne({
      user: req.user._id,
      isActive: true,
    });

    if (existingCart) {
      return res.status(400).json({
        message:
          "User already has an active cart. Please update the existing cart instead.",
      });
    }

    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res
          .status(400)
          .json({ message: `Product ${item.product} not found` });
      }

      // نحول القيم لأرقام علشان ميطلعش NaN
      const price = Number(product.price);
      const quantity = Number(item.quantity);

      if (isNaN(price) || isNaN(quantity)) {
        return res.status(400).json({
          message: `Invalid data: price = ${product.price}, quantity = ${item.quantity}`,
        });
      }

      const subTotal = price * quantity;
      totalAmount += subTotal;

      validatedItems.push({
        product: product._id,
        quantity,
        price,
        subTotal,
      });
    }

    const cart = new Cart({
      user: req.user._id,
      items: validatedItems,
      totalAmount,
    });

    await cart.save();
    await cart.populate("items.product", "name price photo");

    res.status(201).json({
      message: "Cart created successfully",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update cart
export const updateCart = async (req, res) => {
  try {
    const { items, action } = req.body;
    
    const cart = await Cart.findById(req.params.id);
    
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    if (action === "clear") {
      cart.items = [];
      cart.totalAmount = 0;
    } else {
      let totalAmount = 0;
      const updatedItems = [];

      for (const item of items) {
        const product = await Product.findById(item.product);
        if (!product) {
          return res.status(400).json({ message: `Product ${item.product} not found` });
        }

        if (product.stock < item.quantity) {
          return res.status(400).json({ 
            message: `Insufficient stock for product ${product.name}` 
          });
        }

        totalAmount += product.price * item.quantity;

        updatedItems.push({
          product: item.product,
          quantity: item.quantity
        });
      }

      cart.items = updatedItems;
      cart.totalAmount = totalAmount;
    }

    await cart.save();
    await cart.populate("items.product", "name images stock");

    res.json({
      message: "Cart updated successfully",
      cart
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get user's cart
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ 
      user: req.user._id, 
      isActive: true 
    }).populate("items.product", "name images stock");

    if (!cart) {
      return res.status(404).json({ message: "No active cart found" });
    }

    res.json({ cart });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
