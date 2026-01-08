const express=require('express')
const router=express.Router()
const Logincontroller=require('../Controller/LoginConttroller')






router.post('/login',Logincontroller.Login)


module.exports=router