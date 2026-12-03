
const { User, Renter } = require("../models/user");
const JWT = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcrypt");
const registerRenter = async (req, res, next) => {
    try {
        const { name, email, password, age } = req.body;

       // if (!name || !email || !password || age === undefined || age === null || age === "") {
        //    return res.status(400).json({
        //        success: false,
        //        message: "All fields are required"
       //     });
        const existingRenter = await Renter.findOne({ email });
        if (existingRenter) {
            return res.status(409).json({
                success: false,
                exist: true,
                message: "User already exists",
                data: email
            });
        }
        const hashedpassword = await bcrypt.hash(password, 14);
        const data = new Renter({
            username: name,
            email,
            password: hashedpassword,
            age
        });
        await data.save();
        return res.status(201).json({
            success: true,
            message: "Renter registered successfully",
            data: {
                id: data._id,
                username: data.username,
                email: data.email,
                age: data.age
            }
        });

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
                message: "Email already exists"
            });
        }
        next(error);
    }
};
const loginRenter = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }
        const renter = await Renter.findOne({ email });
        if (!renter) {
            return res.status(404).json({
                success: false,
                message: "The user not found"
            });
        }

        const validpassword = await bcrypt.compare(
            password,
            renter.password
        );

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "The password is wrong"
            });
        }
        const token = JWT.sign(
            {
                id: renter._id,
                role: "renter"
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );
        return res.status(200).json({
            success: true,
            message: "Renter login successful",
            token: token,
            userdata: {
                id: renter._id,
                username: renter.username,
                email: renter.email,
                age: renter.age
            }
        });

    } catch (error) {
        next(error);
    }
};
const registerOwner = async (req, res, next) => {
    try {
        const { name, email, password, age } = req.body;

      //  if (!name || !email || !password || age === undefined || age === null || age === "") {
      //      return res.status(400).json({
      //          success: false,
      //          message: "All fields are required"
      //      });
      //  }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                exist: true,
                message: "User already exists",
                data: email
            });
        }
        const hashedpassword = await bcrypt.hash(password, 14);
        const data = new User({
            username: name,
            email,
            password: hashedpassword,
            age
        });
        await data.save();
        return res.status(201).json({
            success: true,
            message: "Owner registered successfully",
            data: {
                id: data._id,
                username: data.username,
                email: data.email,
                age: data.age
            }
        });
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
                message: "Email already exists"
            });
        }
        next(error);
    }
};

const loginOwner = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "The user not found"
            });
        }
        const validpassword = await bcrypt.compare(
            password,
            user.password
        );
        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "The password is wrong"
            });
        }
        const token = JWT.sign(
            {
                id: user._id,
                role: "owner"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );
        return res.status(200).json({
            success: true,
            message: "Owner login successful",
            token: token,
            userdata: {
                id: user._id,
                username: user.username,
                email: user.email,
                age: user.age
            }
        });

    } catch (error) {
        next(error);
    }
};
module.exports = {
    registerRenter,
    loginRenter,
    registerOwner,
    loginOwner
};
