import userModel from '../models/user.js'
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import crypto from "crypto"; 
let createUser= async(req,res)=>{
    let user=req.body;
   let savedUser= await userModel.create(user)  
   res.status(201).json({data:savedUser})

}
let getUser=async(req,res)=>{
    let user=await userModel.find()
    // .select("firstName")
    res.status(200).json({data:user,status:"Done"})
}
let deleteUser=async(req,res)=>{
let {id}=req.params;
let deleteUserById=await userModel.findByIdAndDelete(id)
if(!deleteUserById){
    res.status(404).json({message:"user not found"})
}else{
    res.status(200).json({message:"user has been deleted",data:deleteUserById})
}

}
let updateUser=async(req,res)=>{
    let {id}=req.params;
    let data=req.body;
    let updatedUser=await userModel.findByIdAndUpdate(id,data,{new :true})
    res.status(200).json({data:updatedUser,status:"Done"})
    if(!updatedUser){
        res.status(404).json({message:"user not found"})

    }else{
        
        res.status(201).json({data:updatedUser,status:"Done"})
    }
}
let userLogin= async(req,res)=>{
    let {username,password}=req.body;
    if(!username || !password){
        res.status(404).json({message:"please provide email and passwordssss"})
    }
let userData=await userModel.findOne({username})
if(!userData){
    res.status(401).json({message:"invalid email or password"})
}
    let isValid=await bcrypt.compare(password,userData.password)
    if(!isValid){
        res.status(404).json({message:"please provide email and password"})

    }else{
        //genrate token 

       let token = jwt.sign(
  { id: userData._id, username: userData.username, role: userData.role },
  process.env.SECRET
);
        res.status(200).json({token})
    }
}

 const forgetPassword = async (req, res) => {
  try {
    const { username } = req.body;

    // 1) دور على اليوزر
    const user = await userModel.findOne({ username });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2) اعمل توكن عشوائي
    const resetToken = crypto.randomBytes(32).toString("hex");

    // 3) خزنه في الـ user مع وقت الانتهاء
    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 1000 * 60 * 15; // 15 دقيقة
    await user.save();

    // 4) رجع اللينك (بدل الإيميل)
    const resetLink = `http://localhost:5000/api/auth/reset-password/${resetToken}`;
    res.status(200).json({
      message: "Password reset link generated",
      resetLink,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
 const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;

    // 1) دور على اليوزر بالتوكن
    const user = await userModel.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: Date.now() }, // لسه شغال
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();

    res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export  {createUser,getUser,deleteUser,updateUser,userLogin,forgetPassword,resetPassword}