import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';

export const createOrder = async (req, res) => {
  const { productId, quantity, deliveryLocation } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Insufficient product stock available' });
    }

    const totalPrice = product.price * quantity;

    const order = await Order.create({
      product: product._id,
      productName: product.name,
      buyer: req.user._id,
      buyerName: req.user.name,
      farmer: product.farmer,
      quantity,
      price: totalPrice,
      deliveryLocation,
    });

    // Reduce product stock
    product.stock -= quantity;
    await product.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getFarmerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ farmer: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBuyerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Ensure the farmer who received the order, or the buyer who placed it, can update it
    const isFarmer = order.farmer.toString() === req.user._id.toString();
    const isBuyer = order.buyer.toString() === req.user._id.toString();

    if (!isFarmer && !isBuyer) {
      return res.status(403).json({ message: 'Not authorized to update this order' });
    }

    // Restrict status flows if needed, but allow basic updates for simplicity
    order.status = status;
    const updatedOrder = await order.save();

    // If order cancelled, return stock to product
    if (status === 'Cancelled') {
      const product = await Product.findById(order.product);
      if (product) {
        product.stock += order.quantity;
        await product.save();
      }
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
