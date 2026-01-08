
const mongoose=require('mongoose')

const mongoseurl='mongodb+srv://shahanaip222:zFZOPlVkATBj5iZu@cluster0.vqq30xy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'



const connectDB=async () => {
    try {
        const conn=mongoose.connect(mongoseurl)
        console.log("db is connected")
        
    } catch (error) {
        console.log(error)
        
    }
    
}





module.exports=connectDB