import mongoose from "mongoose";

const categorySchema = mongoose.Schema({
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
    required: true,
  },
  name: { type: String, required: true, unique: true, trim: true },

  description: String,
});

const categoryModel = mongoose.model("Category", categorySchema);
export default categoryModel;
