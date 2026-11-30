const express = require("express")
const cors = require("cors")
const app = express()
app.use(cors())
app.use(express.json())

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        succuss: true,
        message: "ok succuss"
    })
})

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const userRoutes=require("./routes/userRoutes")
app.use("/api/users",userRoutes)

app.listen(5001,()=>{
    console.log("server is running on port 5001")
    console .log("succuss")
})