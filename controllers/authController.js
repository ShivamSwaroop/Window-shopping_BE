import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken"


const generateToken = (id)=>{
    return jwt.sign({id}, process.env.JWT ,{expiresIn: "30d"})  ;
}

export const registerUser = async (req, res)=>{
    const {name, email, password} = req.body;
    try{
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    })
    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
    })
}catch(err){
    return res.status(500).json({message: "Error registering user", error: err.message});
}
};
export const loginUser = async (req, res)=>{
    const {email, password} = req.body;
    try{

    const user = await User.findOne({email});

    if(!user){return res.status(400).json({message: "user not found"})}

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){return res.status(400).json({message: "invalid credentials"});}

    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
    })
    }catch(err){
        return res.status(500).json({message: "Error logging in user" , error: err.message})
    }
}