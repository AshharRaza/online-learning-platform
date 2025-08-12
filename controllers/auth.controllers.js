import { AdminUserEmail, BackLockCheck, CheckUserEmail, comparePassword,  generateToken,  GetCourse, hashComingPassword, StoreAdminData, StorePaymentDetail, StoreUserBack } from "../services/auth.services.js"
import { BackendData } from "../services/courseData.services.js"

export const PostRegister = async(req,res) => {

    console.log(req.body)
    const {name,email,password} = req.body
    const emailCheck = await CheckUserEmail(email)
    // console.log("checkemail",emailCheck)

    if(emailCheck){
        return res.status(400).json({ message: 'Email already exists' });
    }

    const hashPassword = await hashComingPassword(password)
    const StoreUser = await StoreUserBack(name,email,hashPassword)
    if(StoreUser){
        return res.status(200).json({message: "Email Register Successful"})
    }

    // console.log(hashPassword)


}

export const PostAdminLogin = async(req,res) => {

    // console.log(req.body)
    const {email,password} = req.body
    const user =  await AdminUserEmail(email)
    // console.log(user)
    

    if(!user){
        return res.status(400).json({message:"Email not Exist"})
    }

    const passwordCheck = await comparePassword(user.password, password)
    // console.log(passwordCheck)

    if(!passwordCheck){

        return res.status(400).json({message: "Wrong password or Email"})

    }

    const token = generateToken({
        id:user.id,
        name:user.name,
        email: user.email
    })
    // console.log(token)
    res.cookie("access_token",token);

    return res.status(200).json({message:"Login Successful"})

    



}

export const PostAdminRegister = async(req,res) => {
    // console.log(req.body)

    const {name,company,email,password} = req.body
    const adminEmailCheck = await AdminUserEmail(email)
    // console.log(adminEmailCheck)

    if(adminEmailCheck){
        return res.status(400).json({ message: 'Email already exists' });
    }
    const hashPassword = await hashComingPassword(password)
    // console.log(hashPassword)
    
    const adminStore = await StoreAdminData(name,company,email,hashPassword)

}

export const LogoutAdmin = (req,res) => {
    // console.log("hiiiii")
    res.clearCookie("access_token")
    // console.log("cookie clear")

    return res.status(200).json({message:"Logout Successful"})
}

export const PostLogin = async(req,res) => {

     const {email,password} = req.body
    const user =  await CheckUserEmail(email)
    // console.log("login",user)
    

    if(!user){
        return res.status(400).json({message:"Email not Exist"})
    }

    const passwordCheck = await comparePassword(user.password, password)
    // console.log(passwordCheck)

    if(!passwordCheck){

        return res.status(400).json({message: "Wrong password or Email"})

    }

    const token = generateToken({
        id:user.id,
        name:user.name,
        email: user.email
    })
    // console.log(token)
    res.cookie("course_token",token);

    return res.status(200).json({message:"Login Successful"})

    // console.log(req.clientIp)
    // const session = await createSession(user.id,{
    //     ip: req.clientIp,
    //     userAgent: req.headers["user-agent"],
    // })
    // const accessToken = createAccessToken(
    //    { id: user.id,
    //     name: user.name,
    //     email: user.email,
    //     sessionId: session.id
    
    // }
    // )
    // const RefreshToken = createRefreshToken(session.id)

    // const baseConfig = {httpOnly: true, secure: true};
    // res.cookie("access_token",accessToken,{
    //     ...baseConfig,
    //     maxAge: "15d"
    // })

    // res.cookie("refresh_token",RefreshToken,{
    //     ...baseConfig,
    //     maxAge: 15*60
    // })

}

export const PostBuyCourse = async(req,res) => {

    console.log("myToken",req.user)
    if(!req.user){
        return res.status(401).json({message: "Please Login"})
    }
    const backData = await BackendData()
    return res.status(200).json(backData)

}

export const PaymentData = async(req,res) => {

    if(!req.user){
        return res.status(400).json({message:"Please Create a Account and Login"})
    }
    // console.log("req.user",req.user)
    // console.log(req.body)
    const {id,courseTitle,price} = req.body
    const paymentDetail = await StorePaymentDetail(req.user.id,id,courseTitle,price)
    // console.log("pd",paymentDetail)
    return res.status(200).json({message:"Payment Successful"})
}

export const GetMyCourses = async(req,res) => {

    if(!req.user){
        return res.status(400).json({message: "Please Login"})
    }
    const myCoursesPage = await GetCourse(req.user.id)

    // console.log(myCoursesPage)
    return res.json(myCoursesPage)

    
}

export const VerifyLock = async(req,res) => {

    const courseId = req.params.id
    console.log("ci",courseId)
    console.log("RU",req.user)
    const Lock = await BackLockCheck(req.user.id,courseId)
    console.log("Lock",Lock)
    return res.status(200).json(Lock)

}

export const CheckLogin = (req,res) => {

    if(req.user){
        return res.status(200).json(req.user)
    }
    return res.status(400).json({message:"logout"})

}

export const UserLogout = (req,res) => {

    res.clearCookie("course_token")
    return res.status(200).json({message: "You are Logout"})
}

export const RequestAdmin = (req,res) => {
    console.log("reqAd",req.user)
    if(!req.user){
        return res.status(400).json({message: "Login First"})
    }
    return res.status(200).json(req.user)
}

