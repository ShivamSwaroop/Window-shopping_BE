import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next)=>{
    let token;

    try{
        if(
            req.headers.authorization &&
            req.headers.authorization.startsWith("JWT")
        ){
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWT)

            req.user = await User.findById(decoded.id).select("-password");

            return next();
        }
        return res.status(401).json({message: "Not authorized, no token"});
    }catch(err){
        return res.status(401).json({message: "Not authorized, token failed", error: err.message});
    }
}
export default protect;