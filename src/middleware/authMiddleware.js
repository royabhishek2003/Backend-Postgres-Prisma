import {prisma} from "../config/db.js"
import jwt from "jsonwebtoken"

export const authMiddleware= async(req, res, next)=>{
    console.log("Auth middleware reached ")
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        token= req.headers.authorization.split(" ")[1];
    }else if(req.cookies?.jwt){
        token= req.cookies.jwt;
    }

    if(!token){
        return res.status(401).json({
            error:"Not authorized on the token provided!"
        })
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // find the user exits corresponding to the existing jwt token

        const user = await prisma.user.findUnique({
            where: {id: decoded.id}
        })

        if(!user){
            return res.status(401).json({
                error:"user corresponsing to this token does not exist"
            })
        }

        // added user feild in request for the next controller operation 
        req.user= user
        // user found 
        next()
    }
    catch(error){
        return res.status(500).json({
            message:"Invalid or expired token",
            error: error
        })
    }
    
    
}