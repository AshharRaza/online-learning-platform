import express from "express"
import cors from "cors"
import { router } from "./routes/getData.routes.js"
import requestIp from "request-ip"
import {fileURLToPath} from "url"
import path from "path"
import multer from "multer"
import { AuthRouter } from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import { VerifyAuthorization } from "./middleware/verify-auth-middleware.js"
import { VerifyAuthorizationUser } from "./middleware/verify-auth-middlewareUser.js"


const app = express()

const corsOption = {
    origin : "http://localhost:5173",
    methods: ["GET, POST, PUT, DELETE, PATCH, HEAD"],
    credentials : true
}


app.use(cors(corsOption))
app.use(express.json())
app.use(cookieParser())

app.use(requestIp.mw())

app.use(VerifyAuthorization)

app.use(VerifyAuthorizationUser)
app.use(router)
app.use(AuthRouter)




// app.use(router)

const PORT = process.env.PORT;
app.listen(PORT, (req,res) => {

    console.log(`Server started at ${PORT}`)
})