import jwt from "jsonwebtoken";

export const isAuthenticated = async (req, res, next) => {
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({
                message: "Unauthorized",
                success: false
            });
        }
        const decode = await jwt.verify(token, process.env.SECRET_KEY);
        if(!decode){
            return res.status(401).json({
                message: "Unauthorized",
                success: false
            });
        }
        req.id=decode.userId;
        next();
    }
    catch(error){
        console.log("Error in authentication middleware:", error);
    }
}

export default isAuthenticated;