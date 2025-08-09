import { verifyToken } from "../services/auth.services.js";

export const VerifyAuthorizationUserCourse = (req,res,next) => {

    const token = req.cookies.mycourse_token;
    console.log("toekn;",token)

    if(!token){
        req.user = null;
        return next();
    }

    try {
        const decodedToken = verifyToken(token)
        console.log(decodedToken)
        req.user = decodedToken
        // console.log("RU",req.user)
        
    } catch (error) {
        // console.log("jhiih")
        req.user = null
    }
    return next()
}