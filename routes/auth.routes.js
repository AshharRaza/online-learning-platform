import { Router } from "express";
import { CheckLogin, GetMyCourses, LogoutAdmin, PaymentData, PostAdminLogin, PostAdminRegister,    PostBuyCourse,    PostLogin,  PostRegister, UserLogout, VerifyLock } from "../controllers/auth.controllers.js";
import { VerifyAuthorizationUser } from "../middleware/verify-auth-middlewareUser.js";
import { ChatWithBot } from "../GeminiChatbot/Chatbot.js";


const authRouter = Router()

authRouter.post("/register",PostRegister)
authRouter.post("/adminlogin",PostAdminLogin)
authRouter.post("/adminregister",PostAdminRegister)
authRouter.post("/admin/logoutadmin",LogoutAdmin)
authRouter.post("/login",PostLogin)

authRouter.get("/courses/:id",PostBuyCourse)
authRouter.post("/courses/:id/buynow",PaymentData)
authRouter.get("/mycourses", VerifyAuthorizationUser ,GetMyCourses)

authRouter.get("/access_course/:id",VerifyAuthorizationUser ,VerifyLock)
authRouter.get("/checklogin",CheckLogin)
authRouter.post("/logout",UserLogout)
authRouter.post("/chatbot",ChatWithBot)

export const AuthRouter = authRouter