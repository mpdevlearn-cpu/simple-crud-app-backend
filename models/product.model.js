import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter product name'],
      trim: true, // elimina espacios en blanco antes y después
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Quantity cannot be negative'], // valida valor mínimo
    },
    price: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Price cannot be negative'], // valida valor mínimo
    },
    image: {
      type: String,
      required: false,
      trim: true,
      validate: {
        validator: function (v) {
          return !v || /^https?:\/\/.+/.test(v); // valida formato URL si hay valor
        },
        message: 'Invalid URL format for image',
      },
    },
  },
  {
    timestamps: true, // campos createdAt y updatedAt automáticos
  }
);

const Product = mongoose.model('Product', ProductSchema);

export default Product;
