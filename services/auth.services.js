import  argon2 from "argon2"
import { db } from "../config/db.js"
import { admin, courses, paymentTable, register, sessionTable } from "../drizzle/schema.js"
import { and, eq } from "drizzle-orm"
import jwt from "jsonwebtoken"

export const hashComingPassword = async(password) => {

   return await argon2.hash(password)

}

export const StoreUserBack = async(name,email,password) => {

    // console.log("back",name,email,password)
    const [user] = await db.insert(register).values({name,email,password})
    return user

    
}
export const CheckUserEmail = async(email) => {

    const [checkEmail] = await db.select().from(register).where(eq(register.email,email))
    return checkEmail

}

export const StoreAdminData = async(name,company,email,password) => {
    // console.log(name,company,email,password)
     const [user] = await db.insert(admin).values({name,company,email,password})
    return user

}

export const AdminUserEmail = async(email) => {
    const [checkEmail] = await db.select().from(admin).where(eq(admin.email,email))
    return checkEmail

}

export const comparePassword = async(hashPassword,password) => {
    return await argon2.verify(hashPassword,password)
}

export const generateToken = ({id,name,email}) => {

    return jwt.sign({id,name,email},process.env.JWT_SECRET,{
        
        expiresIn: "30d"
    })
}

// export const createSession = async(userId, {ip, userAgent}) => {
//   console.log(ip,userAgent)
//   const [session] = await db.insert(sessionTable).values(userId,ip,userAgent).$returningId()
//   return session

// }

// export const createAccessToken = async({id,name,email,sessionId}) => {
//   return jwt.sign({id,name,email,sessionId}, process.env.JWT_SECRET,{

//     expiresIn: 15*60
//   })
// }
// export const createRefreshToken = async({id,name,email,sessionId}) => {
//   return jwt.sign({sessionId}, process.env.JWT_SECRET,{

//     expiresIn: "1w"
//   })
// }

export const verifyToken = (token) => {
    return jwt.verify(token,process.env.JWT_SECRET);
}

export const StorePaymentDetail = async(userId,courseId,title,price) => {
    console.log(userId,courseId,title,price)
    const amount = Math.floor(price)
    console.log(amount)
    console.log(typeof userId)
   const [pay] =  await db.insert(paymentTable).values( { userId,courseId,courseName: title,amount: amount})
   console.log(pay)
    return pay
}

export const GetCourse = async(userId) => {

    const [data] = await db.select().from(paymentTable).where(eq(paymentTable.userId,userId))
   
    const course = await db.select().from(courses).where(eq(courses.id,data.courseId))
    return course
}

export const BackLockCheck = async (userId, courseId) => {
  const [data] = await db
    .select()
    .from(paymentTable)
    .where(
      and(
        eq(paymentTable.userId, userId),
        eq(paymentTable.courseId, courseId),
        eq(paymentTable.status, "success")
      )
    );

  if (data) {
    // Record exists
    return true;
  } else {
    // No record found
    return false;
  }
};