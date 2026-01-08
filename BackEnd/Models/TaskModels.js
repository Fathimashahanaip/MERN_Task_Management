const mongoose=require('mongoose')

const TaskSchema=new mongoose.Schema({
    task_title:{
        "type":String,
        "required":true
    },
    task_assign_date:{
        "type": Date
    },
    assigned_to:{
        "type":mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    assign_from:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'admins',
        required:true
    },
    duedate:{
        "type":Date
    },
    status:{
        "type":String
    },
    priority:{
        "type":String
    },
    project:{
        "type":mongoose.Schema.Types.ObjectId,
        ref:'Projects'
        },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
       
    },
    admin:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"admins"
       
    }
    
})


const Task=mongoose.model('tasks',TaskSchema)
module.exports=Task;