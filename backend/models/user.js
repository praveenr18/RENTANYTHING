const mongoose = require("mongoose")
const ownerSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number, required: true },
})
const renterSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number, required: true },
})
const User = mongoose.model("User", ownerSchema)
const Renter = mongoose.model("Renter", renterSchema)
module.exports = { User, Renter }