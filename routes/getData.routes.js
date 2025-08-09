import { Router } from "express";
import { AddComment, GetReview, GettingAdminData, PostAdminPage, PostBackData } from "../controllers/courses.controllers.js";
import { VerifyAuthorization } from "../middleware/verify-auth-middleware.js";
import { RequestAdmin } from "../controllers/auth.controllers.js";

const route = Router()



route.post("/admin",PostAdminPage)
route.get("/courses",PostBackData)
route.get("/admin/manage",VerifyAuthorization,GettingAdminData)
route.get("/requestadmin",VerifyAuthorization,RequestAdmin)
route.post("/comment",AddComment)
route.get("/getcomment",GetReview)



export const router = route