const express=require('express')
const router=express.Router()
const {registerUserContr, loginUserContr, verifyUserEmailContr, verifyDeletedCtrl}=require('../controllers/userAuthController')

router.post('/register',registerUserContr)
router.post('/login',loginUserContr)
router.delete('/verified',verifyDeletedCtrl)
router.get('/:userId/verify/:token',verifyUserEmailContr)



module.exports=router