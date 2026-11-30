const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const userRoutes = require("./routes/userRoutes")
const app = express()
app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()
})
app.get("/api/get", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ok success",
  })
})
app.use("/api/users", userRoutes)
connectDB()
const PORT = 5050
app.listen(PORT, () => {
  console.log(`NEW server is running on port ${PORT}`)
})