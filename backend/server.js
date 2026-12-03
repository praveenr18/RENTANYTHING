const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const userRoutes = require("./routes/userRoutes")
const app = express()
app.use(cors())
app.use(express.json())
const authRoutes=require("./routes/authRoutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")
app.use("/api/users", userRoutes);
app.use("/api/auth",authRoutes)
app.use(errormiddleware)

app.get("/api/get", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ok success",
  })
})
app.use("/api/users", userRoutes)
connectDB()
app.listen(5000, () => {
  console.log("server is running on port 5000")
})