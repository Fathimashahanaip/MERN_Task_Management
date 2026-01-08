const Admin=require('../Models/Adminmodels')
const Project=require('../Models/ProjectModels');
const Task = require('../Models/TaskModels');




const createAdmin=async( admindata)=>{
    const admin=new Admin(admindata)
    return await admin.save();

}

const findAdminbyemail=async(email)=>{
    return await Admin.findOne({email})
}
const findAdminbyId=async(id)=>{
    return await Admin.findById(id)
}

const findAllAdmin=async()=>{
    return await Admin.find()
}
 
const findAdminbyidandUpdate=async (id,updatedata) => {
    
    const admin= Admin.findByIdAndUpdate(id,updatedata,{new:true})
    return admin

    
}

//Project

const createproject=async(projectdata)=>{
    const project=new Project(projectdata)
    return await project.save()
}

const findprojectbyid=async (id) => {
    return await Project.findById(id).populate("admin","firstname lastname email")
    
}
const allprojects=async () => {
    return await Project.find()
    
}
const projectuderadmin=async (id) => {
    return await Project.find({admin:id})
    
}


const deleteproject=async (id) => {
    return await Project.findByIdAndDelete(id)
    
}
const updateproject=async (id,update) => {
    const proupdate=Project.findByIdAndUpdate(id,update)
    return await proupdate
    
}
const Addtasks=async(taskdata)=>{
    const tasks=new Task(taskdata)
    return await tasks.save()
}
const findtaskbyid=async (id) => {
    return await Task.findById(id).populate('assign_from',"firstname lastname email")
    .populate("assigned_to","firstname lastname email")
    .populate("project","projectname")
    
}
const updatetask=async (id,update) => {
    return await Task.findByIdAndUpdate(id,update,{new:true})
    
}
const deletetask=async (id) => {
    return await Task.findByIdAndDelete(id)
    
}
const viewprojectandtask=async (prjectid) => {
    return await Task.find({project:prjectid})

    
}

module.exports={
    createAdmin,
    findAdminbyId,
    findAdminbyemail,
    findAllAdmin,
    findAdminbyidandUpdate,
    createproject,
    findprojectbyid,
    deleteproject,
    updateproject,
    Addtasks,
    findtaskbyid,
    updatetask,
    deletetask,allprojects,
    viewprojectandtask,
    projectuderadmin
}