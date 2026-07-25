import mongoose from "mongoose";

const tableSchema = mongoose.Schema({
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
    required: true,
  },
  tableNumber: {
    type: Number,
    required: true,
    unique: true,
  },

  status: {
    type: String,
    enum: ["available", "occupied", "reserved"],
    default: "available",
  },
 
});

const tableModel = mongoose.model("Table", tableSchema);
export default tableModel;
