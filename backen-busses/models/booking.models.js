// models/Booking.js
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bus: { type: mongoose.Schema.Types.ObjectId, ref: "Bus", required: true },
  seatsBooked: { type: [Number], required: true }, // array of seat numbers
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, enum: ["Pending", "Completed", "Failed"], default: "Pending" },
  bookingStatus: { type: String, enum: ["Confirmed", "Cancelled"], default: "Confirmed" },
  bookingDate: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
