const express=require('express')
// const adminService=require('./services/AdminServices.js')
const adminroute=require('./Routes/Adminroutes.js')
const Loginroute=require('./Routes/Loginroute.js')
const userroute=require('./Routes/Userrotes.js')
// const admincontroller=require('./Controller/AdminController.js')



require('dotenv').config();
const cors=require('cors')


const app=express()
const connectDB=require('./config/db.js')



const PORT=5000;
connectDB();


app.use(cors())
app.use(express.json())

app.use('/api/admin',adminroute)
app.use('/api',Loginroute)

app.use('/api/user',userroute)



app.listen(PORT,()=>console.log(`Server is running on Port ${PORT} `))

