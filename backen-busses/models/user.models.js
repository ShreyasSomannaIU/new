import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phoneNumber: { 
        type: String 
    },
    password: {
        type: String,
        required: true
    },
    role: { 
        type: String, 
        enum: ["user", "admin"], default: "user" },
},
    { timestamps: true })

export const user = mongoose.model("user", userSchema)