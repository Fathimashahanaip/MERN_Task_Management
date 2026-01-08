// const express=require('express')
// const Admin=require('../Models/Adminmodels')
// const User=require()
// const bcrypt=require('bcryptjs')
// const generatetoken=require('../config/jwttocken')





// const Login=async (req,res) => {
//     try {
//         const {email,password,role}=req.body;
//         if(!email||!password){
//             res.status(400).json({message:"All Fields are required"});
//         }
//        
//         const admin=await Admin.findOne({email:email})
//         if(!admin){
//             res.status(400).json({message:"No Admin is found"})
//         }
//         const match=await bcrypt.compare(password,admin.password)

//         if(!match){
//             res.status(400).json({message:"Invalid Password"})
//         }

//         const token= generatetoken({id:admin._id,role:admin.role})

//         res.json({
//             id:admin._id,
//             firstname:admin.firstname,
//             lastname:admin.lastname,
//             companyname:admin.companyname,
//             email:admin.email,
//             role:admin.role,
//             token

//         })
//     
        
//     } catch (error) {
//         console.log("error",error)
//         res.status(400).json({message:"login unsuccessfull"})
        
//     }
    
// }


// module.exports={
//     Login
// }



const express=require('express')
const Admin=require('../Models/Adminmodels')
const bcrypt=require('bcryptjs')
const generatetoken=require('../config/jwttocken')
const User = require('../Models/UserModels')





const Login=async (req,res) => {
    try {
        const {email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({message:"All Fields are required"});
        }
        // if(role=="Admin"){
        let account=await Admin.findOne({email:email})
        // let role="Admin"
        if(!account){
              account=await User.findOne({email:email})
            // let role="User"
        }
         if (!account) {
      return res.status(400).json({ message: "No account found with this email" });
    }
        const match=await bcrypt.compare(password,account.password)

        if(!match){
            return res.status(400).json({message:"Invalid Password"})
        }

        const token= generatetoken({id:account._id,role:account.role})

        return res.json({
            id:account._id,
            firstname:account.firstname,
            lastname:account.lastname,
            email:account.email,
            role:account.role,
            token

        })
    // }
        
    } catch (error) {
        console.log("error",error)
        return res.status(400).json({message:"login unsuccessfull"})
        
    }
    
}


module.exports={
    Login
}