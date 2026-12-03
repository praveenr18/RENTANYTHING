const { User} = require("../models/user")
const { Renter }= require("../models/user")
const getusers=async(req,res)=>{
        try{
            const users=await User.find().select("-password")
            res.status(200).json({
                success:true,
                message:"data fetched",
                data:users
            })
        }
        catch(error){
            res.status(500).json({
                success:false,
                message:"Failed to fetch message",
                error:error.message
            })
        }
    }

const getrenter=async(req,res)=>{
        try{
            const users=await Renter.find().select("-password")
            res.status(200).json({
                success:true,
                message:"data fetched",
                data:users
            })
        }
        catch(error){
            res.status(500).json({
                success:false,
                message:"Failed to fetch message",
                error:error.message
            })
        }
    }
    const getusersById=async(req,res)=>{
    try{
        const userdata=await User.findById(req.user.id).select("-password") 
        res.status(200).json({
            success:true,
            message:"Data Fetched Successfully",
            data:userdata
        })
    }
    catch(error)
    {
       next(error)
    }
}
const getrenterById=async(req,res)=>{
    try{
        const userdata=await Renter.findById(req.user.id).select("-password") 
        res.status(200).json({
            success:true,
            message:"Data Fetched Successfully",
            data:userdata
        })
    }
    catch(error)
    {
       next(error)
    }
}
module.exports = {getusers,getrenter,getrenterById,getusersById}