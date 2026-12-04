import {prisma} from "../config/db.js"
import {generateToken} from "../utils/generateToken.js"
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
        const token= await generateToken(user.id, res);
        return res.status(201).json({
            message:"User created successfully",
            data:{
                id:user.id,
                name: user.name,
                email:user.email,
            },
            token
        })
        
    }catch(error){
        console.error(`Error while registering user: `, error);
        return res.status(500).json({
            message:`Error while registering user: ${error}`
        })
    }


}

const login = async(req, res)=>{
    const {email, password}= req.body;
     const user = await prisma.user.findUnique({
            where:{email: email}
        });
    
    if(!user){
        return res.status(401).json({
            "message":" user is not registered please register first"
        })
    }
    // Hash password 
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(!isPasswordCorrect){
            return res.status(400).json({
                "message":"Incorred passord. Please Enter a correct password "
            })
        }
    
        // generate a jwt 
    const token= await generateToken(user.id, res);
     return res.status(201).json({
            message:"User logged in successfully ",
            data:{
                id:user.id,
                name: user.name,
                email:user.email,
            },
            token
        })


}

const logout= async(req, res)=>{

    res.cookie("jwt","",{
        httponly:true,
        expires: new Date(0)
    })

    return res.status(200).json({
        "status":"success",
        message:"user logged out successfully"   
    })

}

export  {register, login, logout}