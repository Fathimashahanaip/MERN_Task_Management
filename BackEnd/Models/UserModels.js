const mongoose=require('mongoose')


const UserSchema=new mongoose.Schema({
    firstname:{
        "type":String,
        "required":true
    },
        lastname:{
        "type":String,
        "required":true
    },
    gender:{
        type:String,
        required:true,
        enum: ["Male", "Female", "Other"]
    },
    dob:{
        type:Date,
        required:true,

    },
        address:{
        "type":String,
        "required":true
    },
        qualification:{
        "type":String,
        "required":true
    },
        workposition:{
        "type":String,
        "required":true
    },
        email:{
        "type":String,
        "required":true
    },
        password:{
        "type":String,
        "required":true
    },
    role:{
        "type":String,
        "default":"User"
    },
     admin:{
          type:mongoose.Schema.Types.ObjectId,
          ref:"admins",
          required:true
         
      }

    

})
const User=mongoose.model('users',UserSchema)

module.exports=User;