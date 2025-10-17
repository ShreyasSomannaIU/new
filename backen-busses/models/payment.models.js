import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  booking: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Booking", 
    required: true 
},
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
},
  amount: { 
    type: Number, 
    required: true 
},
  transactionId: { 
    type: String 
},
  provider: { 
    type: String, 
    enum: ["Stripe", "Razorpay", "PayPal"], 
    required: true 
},
  status: { 
    type: String, 
    enum: ["Success", "Failed", "Pending"], 
    default: "Pending" 
},
}, { timestamps: true });

export const Payment = mongoose.model("Payment", paymentSchema);
