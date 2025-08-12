import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = new GoogleGenerativeAI()

const model = apiKey.getGenerativeModel({model: "gemini-2.0-flash"})

export const ChatWithBot = async(req,res) => {

    const {question} = req.body
    console.log("chatbot",question)
    const data = await getChat(question)
    console.log(data)
    return res.status(200).json(data)

}

const chat = model.startChat({
    history: [
        {
            role: "user",
            parts: [{
                 text: process.env.prompt, // here is you confidential prompt
            }]
        }
    ]
})

async function getChat(question){
    const result = await chat.sendMessage(question)
    const data = result.response.text()
    console.log(chat.history)

    return data
    
}
