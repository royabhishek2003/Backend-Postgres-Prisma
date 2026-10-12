import {prisma} from "../config/db.js"
import bcrypt from "bcryptjs"
const register = async(req, res) =>{
    try{
        const {name,email,password } = req.body;
        console.log("controller started");
        const exists = await prisma.user.findUnique({
            where:{email: email}
        });
        console.log("find user");
        if(exists){
            return res.status(400).json({
                message:"already user exists"
            })
        }
        console.log("user not found");
        // Hash password 
        const salt =  await  bcrypt.genSalt(10);
        const hashedPassword = await  bcrypt.hash(password,salt);
        console.log("password hashed");
        // create user 
        const user = await prisma.user.create({
            data:{
                name: name,
                email: email,
                password: hashedPassword
            }
        })
        console.log("User created");

        return res.status(201).json({
            message:"User created successfully",
            data:{
                id:user.id,
                name: user.name,
                email:user.email,
            }
        })
        
    }catch(error){
        console.error(`Error while registering user: `, error);
        return res.status(500).json({
            message:`Error while registering user: ${error}`
        })
    }


}

export  {register}