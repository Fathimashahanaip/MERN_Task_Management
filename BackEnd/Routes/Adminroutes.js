const express=require('express')
const admincontroller=require('../Controller/AdminController');

const router=express.Router();



// const {protect} =require('../middleware/authMiddleware');


router.post('/adminreg',admincontroller.adminregistration);
router.get('/alladmin',admincontroller.getAlladmin)
router.get('/adminid/:id',admincontroller.getadminbyid)
router.put('/updateadmin/:id',admincontroller.updateAdmin)
router.post('/addproject/:id',admincontroller.AddProject)
router.get('/projectid/:id',admincontroller.getprojectbyid)
router.get('/allproject',admincontroller.getallprojects)
router.get('/adminproject/:id',admincontroller.getadminprojects)
router.delete('/deleteproject/:id',admincontroller.deleteproject)
router.put('/updateproject/:id',admincontroller.updateProject)

router.post('/addtask',admincontroller.Addtask)
router.get('/taskid/:id',admincontroller.findtaskbyid)
router.delete('/deletetask/:id',admincontroller.deletetask)
router.put('/updatetask/:id',admincontroller.updatetask)
router.get('/projecttask/:id',admincontroller.projcttask)


module.exports=router



