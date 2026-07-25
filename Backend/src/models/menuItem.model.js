import mongoose from "mongoose";

const menuItemSchema = mongoose.Schema({
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
    required: true,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: String,
  price: {
    type: Number,
    required: true,
  },
  image_url: {
    type: String,
  },

  isVegetarian: Boolean,

  isAvailable: {
    type: Boolean,
    default: true,
  },
});

const MenuItemModel = mongoose.model("MenuItem", menuItemSchema);

export default MenuItemModel;
