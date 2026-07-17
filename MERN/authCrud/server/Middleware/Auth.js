import jwt from "jsonwebtoken";

const ensureAuthenticated = (req,res,next) => {
    const auth = req.headers['authorization']
    if(!auth){
        res.json(400).json({
            message: 'Authentication failed,JWT is required',
            success:false
        })
    }

    try {
        const decode = jwt.verify(auth,process.env.JWT_SECRET)
        req.user = decode;
        next();
    } catch (error) {
        res.json(400).json({
            message: 'Authentication failed,Token is expired',
            success:false
        })
    }
}

export default ensureAuthenticated;