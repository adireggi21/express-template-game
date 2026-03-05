import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
    background: {
        type: String,
        required: true
    },
    character: {
        type: [String], // array of string
        required: true
    }
}, { _id: false });


const aboutSchema = new mongoose.Schema({
    age: {
        type: Number,
        required: true
    },
    from: {
        type: String,
        required: true
    },
    vessel: {
        type: String,
        default: "N/A"
    },
    likes: String,
    hobbies: String,
    skill: String,
    weapon: String
}, { _id: false });


const staticSchema = new mongoose.Schema({
    border: {
        type: String,
        required: true
    },
    background: {
        type: String,
        required: true
    },
    point: {
        type: [Number], // array of numbers
        required: true
    }
}, { _id: false });


const characterSchema = new mongoose.Schema({
    images: {
        type: imageSchema,
        required: true
    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    form: {
        type: [String],
        required: true
    },
    grade: {
        type: String,
        required: true
    },
    about: {
        type: aboutSchema,
        required: true
    },
    static: {
        type: staticSchema,
        required: true
    },
    shadow: {
        type: String,
        required: true
    },
    slug: {
        type: String
    }
}, {
  timestamps: true // otomatis createdAt & updatedAt
});

export const Character = mongoose.model("Character", characterSchema);