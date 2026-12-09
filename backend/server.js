const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const userRoutes = require("./routes/userRoutes")
const app = express()

const allowedorigins=[
    "http://localhost:5173","https://rentanything-chi.vercel.app"
]

const corsOptions={
    origin:function(origin,callback)
    {
        if(!origin)
        {
            return callback(null,true)
        }
        if(allowedorigins.includes(origin))
        {
            return callback(null,true)
        }
        else{
            return callback(new error("Not allowed by cors"))
        }
    },
    methods:["GET","PUT","POST","PATCH","DELETE"],
    AllowedHeader:["content-type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())



app.use(express.json())
const authRoutes=require("./routes/authRoutes")
const errormiddleware = require("./middleware/errorhandling")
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