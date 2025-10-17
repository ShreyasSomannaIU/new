import mongoose from "mongoose";

const routeSchema = new mongoose.Schema({
  source: { 
    type: String, 
    required: true 
},
  destination: { 
    type: String, 
    required: true 
},
  distance: { 
    type: Number 
}, // optional, in km
  estimatedDuration: { 
    type: String 
}, // e.g. "5h 30m"
  stops: [{ 
    type: String 
}],
}, { timestamps: true });

export const route = mongoose.model("route", routeSchema);
