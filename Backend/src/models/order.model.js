import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
    required: true,
  },
  tableId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Table",
    required: true,
  },
  items: [
    {
      menuItemId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "MenuItem",
        required: true,
      },
      quantity: { type: Number, required: true, min: 1 },
    },
  ],
  status: {
    type: String,
    enum: ["pending", "placed", "cooking", "ready", "served", "cancelled"],
    default: "pending",
  },
  totalAmount: { type: Number, required: true, min: 0 },
  payment: {
    type: new mongoose.Schema({
      merchantOrderId: { type: String },
      phonePeOrderId: { type: String },
      paymentStatus: { type: String },
      transactionId: { type: String },
      paymentMode: { type: String },
    }, { _id: false }),
    default: null,
  },
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order", orderSchema);
export default Order;
