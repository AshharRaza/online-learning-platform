import { eq } from "drizzle-orm"
import { db } from "../config/db.js"
import { admin, Comment, courses } from "../drizzle/schema.js"

export const StoreDatabase = async(data,userId) => {

    const {thumbnail,title,discription,author,addFormLecture,category,price} = data
    
    console.log("Database: ",thumbnail,title,discription,author,addFormLecture,category,price)
    const user =  await db.insert(courses).values({thumbnail,courseTitle:title,description:discription,authorName:author,videoPreview:addFormLecture,category,price,userId})
    return user
}

export const BackendData = async() => {

    try {
        const data = await db.select().from(courses)
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getAdminData = async(userId) => {
    console.log("database")
    console.log(userId)
    
    return await db.select().from(courses).where(eq(courses.userId,userId))

}
export const StoreBackComment = async(text) => {

    return await db.insert(Comment).values({text})
}
export const GetComment = async(req,res) => {

    const data =  await db.select().from(Comment)
    return data

}