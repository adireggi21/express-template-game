import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fname: {
        type: String,
        required: true
    },
    lname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    rememberToken: {
        type: String,
        default: null
    }
}, {
  timestamps: true // otomatis createdAt & updatedAt
});

export const User = mongoose.model("User", userSchema);