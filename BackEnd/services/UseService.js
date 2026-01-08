const express=require('express')
const User=require('../Models/UserModels')
const Task = require('../Models/TaskModels')

const createuser=async(userdata)=>{
    const user=new User(userdata)
    const saveuser=await user.save()
    await saveuser.populate('admin',"firstname lastname email")
    return saveuser;
    

}



const findUserbyEmail=async (email) => {
    return await User.findOne({email})
    
}


const findUserbyId=async(id)=>{
    return await User.findById(id)
}
const findAlluser=async(id)=>{
    return await User.find({admin:id}).populate("admin","firstname lastname email")
}

// const finduserbyidandupdate=async (id,update) => {
//      const user=await User.findByIdAndUpdate(id,update,{new:true})
//      return user
    
// }
const finduserbyidandupdate = async (id, update) => {
  return await User.findByIdAndUpdate(id, update, { new: true });
};

const deleteuser=async (id) => {
    const userd=await User.findByIdAndDelete(id)
    return userd
    
}


const userviewtask=async(userId)=>{
    return await Task.find({assigned_to: userId})
    .populate("assign_from","firstname lastname email")
    .populate("project","projectname")
    .populate("assigned_to","firstname lastname email")

}

const userviewprojecttasks=async(userId,ProjectId)=>{
    return await Task.find({assigned_to: userId,project:ProjectId})
    .populate("assign_from","firstname lastname email")
    .populate("project","projectname")
    .populate("assigned_to","firstname lastname email")

}


const userupdatestatus=async (id,update) => {
    return await Task.findByIdAndUpdate(id,update,{new:true})
        .populate("assign_from","firstname lastname email")
    .populate("project","projectname")
    .populate("assigned_to","firstname lastname email")
    
}


module.exports={
    createuser,
    findUserbyEmail,
    findUserbyId,
    findAlluser,
    finduserbyidandupdate,
    userviewtask,
    deleteuser,
    userviewprojecttasks,
    userupdatestatus
}