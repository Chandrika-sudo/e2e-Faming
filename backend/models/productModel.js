import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
}, {
  timestamps: true
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: 0,
  },
  unit: {
    type: String,
    required: [true, 'Unit (e.g., kg, ton) is required'],
    default: 'kg',
  },
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  farmerName: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: [true, 'Stock quantity is required'],
    min: 0,
    default: 0,
  },
  category: {
    type: String,
    required: true,
    enum: ['Grain', 'Vegetable', 'Fruit', 'Other'],
    default: 'Grain',
  },
  img: {
    type: String,
    default: '🌾', // emoji or icon name
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5,
  },
  reviews: [reviewSchema],
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);
export default Product;
