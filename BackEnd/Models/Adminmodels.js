const mongoose=require('mongoose')
const express=require('express')


const AdminSchema= new mongoose.Schema({
    firstname:{
        "type":String,
    "required":true,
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
        companyname:{
        "type":String,
        "required":true
    },
        email:{
        "type":String,
        "required":true,
        "unique":true
    },
        password:{
        "type":String,
        "required":true
    },
    role:{
        "type":String,
        "default":"Admin"
    }
})


const Admin=mongoose.model("admins",AdminSchema);

module.exports=Admin;