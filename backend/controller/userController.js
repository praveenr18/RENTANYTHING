const { User, Renter } = require("../models/user")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const bcrypt = require("bcrypt")
const registerRenter = async (req, res) => {
  try {
    const { name, email, password, age } = req.body
   // if (!name || !email || !password || !age) {
   //   return res.status(400).json({
   //     success: false,
   //     message: "All fields are Requireddd",
   //   })
  //  }
    const existingRenter = await Renter.findOne({ email })
    if (existingRenter) {
      return res.status(409).json({
        success: false,
        exist: true,
        message: "User already exists",
        data: email,
      })
    }
    const hashedpassword = await bcrypt.hash(password,14);
    const data = new Renter({ username: name, email, password:hashedpassword, age })
    await data.save()
    return res.status(201).json({
      success: true,
      message: "Data stored successfully",
      data,
    })

  } catch (error) {
        if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation error",
            data: error.message
        });
    }
    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Email already exists",
            data: error.message
        });
    }
    return res.status(500).json({
        success: false,
        message: "Registration failed",
        data: error.message
    });
  }
}
const loginRenter = async (req, res) => {
  try {
    const { email, password } = req.body
    const renter = await Renter.findOne({ email })
    if (!renter) {
      return res.status(400).json({
        success: false,
        message: "The user not found",
      })
    }
    const validpassword = await bcrypt.compare(
        password,renter.password
    )
    if (!validpassword) {
      return res.status(400).json({
        success: false,
        message: "The password is wrong",
      })
    }
     console.log("JWT_EXPIRES:",process.env.JWT_EXPIRES)
        const token = JWT.sign({
            id : renter._id,
            role:"renter"
        },
        process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES
        }
    )
    return res.status(200).json({
      success: true,
      message: "The login successful",
      token: token,
      userdata: {
        id: renter._id,
        username: renter.username,
        email: renter.email,
        age: renter.age,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    })
  }
}
const registerOwner = async (req, res) => {
  try {
    const { name, email, password, age } = req.body
  //  if (!name || !email || !password || !age) {
  //    return res.status(400).json({
  //      success: false,
  //      message: "All fields are Required",
  //    })
  //  }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        success: false,
        exist: true,
        message: "User already exists",
        data: email,
      })
    }
    const hashedpassword = await bcrypt.hash(password,14);
    const data = new User({ username: name, email, password:hashedpassword, age })
    await data.save()
    return res.status(201).json({
      success: true,
      message: "Data stored successfully",
      data,
    })
  } catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation error",
            data: error.message
        });
    }
  
    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Email already exists",
            data: error.message
        });
    }
    return res.status(500).json({
        success: false,
        message: "Registration failed",
        data: error.message
    });
  }
}
const loginOwner = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "The user not found",
      })
    }
    const validpassword = await bcrypt.compare(
        password,user.password)
    if (!validpassword) {
      return res.status(400).json({
        success: false,
        message: "The password is wrong",
      })
    }
     console.log("JWT_EXPIRES:",process.env.JWT_EXPIRES)
        const token = JWT.sign({
            id : user._id,
            role:"user"
        },
        process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES
        }
    )
    return res.status(200).json({
      success: true,
      message: "The login successful",
      token: token,
      userdata: {
        id: user._id,
        username: user.username,
        email: user.email,
        age: user.age,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    })
  }
}

module.exports = { registerRenter, loginRenter, registerOwner, loginOwner, };