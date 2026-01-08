const express=require('express')
const router=express.Router()
const userController=require('../Controller/UserController')


router.post('/userreg/:aid',userController.UserReg)
router.get('/alluser/:id',userController.getallUser)
router.get('/userbyid/:id',userController.getuserbyid)
router.put('/userupdate/:id',userController.updateuser)
router.get('/usergetprojectandtaskdata/:projectId/:userId',userController.userviewtaskofproject)
router.delete('/userdelete/:id',userController.userdelete)
router.put('/userupdatestatus/:id',userController.userupdatetaskstatus)

router.get('/usertask/:id',userController.viewtask)



module.exports=router






