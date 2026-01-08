const mongoose=require('mongoose')


const ProjectSchema=new mongoose.Schema({
    projectname:{
        "type":String,
        "required":true
        
    },
    assigning_date:{
        "type":Date,
        
    },
    duedate:{
        "type":Date,

    },
    discription:{
        "type":String
    },
    technologies:{
        "type":[String]
    },
        admin:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"admins",
            required:true
        }

})

const Project=mongoose.model('Projects',ProjectSchema)

module.exports=Project