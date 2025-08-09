import {  BackendData, getAdminData, GetComment, StoreBackComment, StoreDatabase } from "../services/courseData.services.js"

export const PostAdminPage = async(req,res) => {

    try {

        if(!req.user){
            return res.status(400).json({error: "You are LogOut"})
        }
        // console.log("Data from frontend", req.body)
        const userId = req.cookies.access_token; 
        

        if(!userId){
            return res.status(401).json({ error: "Unauthorized" });
        }
        console.log("Userid",userId)
    const storeData = await StoreDatabase(req.body,req.user.id)
    // console.log("Store Data",storeData)
    
    } catch (error) {
        console.log(error)
    }
}

export const PostBackData = async(req,res) => {

    try {
        
        const backData = await BackendData()

        
        console.log("backData",backData)
        res.status(200).json(backData)
        
    } catch (error) {
        console.log(error)
        
    }
        


        
    
       
    
}

export const GettingAdminData = async(req,res) => {

    console.log("req.user",req.user)
    if(!req.user){
        return res.status(400).json({message:"Login Again"})
    }
    //  console.log("👤 req.user at /admin/manage:", req.user);
    try {
        const data = await getAdminData(req.user.id)
    console.log(data)
    return res.status(200).json(data)
    // console.log("hiiiiii")
        
    } catch (error) {
        console.log(error)
        
    }

    

}

export const AddComment = async(req,res) => {

    console.log(req.body)
    const {text} = req.body
    const storeComment = await StoreBackComment(text)
    if(!storeComment){
        return res.status(400).json({message: "Comment Not Store"})
    }
    return res.status(200).json({message:
        "Comment Store Successfully"
    })
    console.log(storeComment)
}

export const GetReview = async(req,res) => {

    const data = await GetComment()
    return res.json(data)
}