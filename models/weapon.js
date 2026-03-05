import mongoose from "mongoose";

const weaponSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true,
        unique: true
    }
}, {
  timestamps: true // otomatis createdAt & updatedAt
});

export const Weapon = mongoose.model("Weapon", weaponSchema);