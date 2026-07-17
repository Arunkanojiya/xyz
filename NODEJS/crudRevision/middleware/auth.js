import dotenv from "dotenv"
import jwt from "jsonwebtoken";
dotenv.config({})

const Authenticated = async(req,res,next)=>{
    const auth = req.headers['authorization']

    if(!auth){
        return res.status(401).json({message:'Unauthorized,requires token'})
    }
    const token = jwt.verify(auth,process.env.SECRET_KEY)
    if(!token){
        return res.status(401).json({message:'Unauthorized,token get expired'})
    }
    next();
}

export {
    Authenticated
}