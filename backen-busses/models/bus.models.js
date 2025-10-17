import mongoose from "mongoose";

const seatSchema = new mongoose.Schema({
  seatNumber: { type: String, required: true }, // e.g., S1, S2
  isBooked: { type: Boolean, default: false },
  bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

const busSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    busNumber: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: [ "Sleeper", "Seater"],
      default: "Seater",
    },
    cool:{
      type:String,
      enum:["AC","Non-AC"],
      default:"Non-AC"
    },
    totalSeats: { type: Number, required: true },
    availableSeats: { type: Number, required: true },
    farePerSeat: { type: Number, required: true },

    // ✅ Direct route fields
    from: { type: String, required: true },
    to: { type: String, required: true },

    operator: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },

    status: {
      type: String,
      enum: ["Scheduled", "Delayed", "Cancelled"],
      default: "Scheduled",
    },

    seats: [seatSchema], // store seat map
  },
  { timestamps: true }
);

export const Bus = mongoose.model("Bus", busSchema);