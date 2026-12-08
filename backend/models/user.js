
const mongoose = require("mongoose");
const ownerSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        minlength: [3, "Name should contain minimum 3 letters"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password should be minimum 8 characters"]
    },
    age: {
        type: Number,
        required: true,
        min: [18, "Age must be at least 18"]
    },
    role: {
        type: String,
        default: "owner"
    }
});
const renterSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        minlength: [3, "Name should contain minimum 3 letters"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password should be minimum 8 characters"]
    },
    age: {
        type: Number,
        required: true,
        min: [18, "Age must be at least 18"]
    },
    role: {
        type: String,
        default: "renter"
    },
    profilePhotokey:{
        type: String,
        default: null

    }
});
const User = mongoose.model("User", ownerSchema);
const Renter = mongoose.model("Renter", renterSchema);
module.exports = { User, Renter };
