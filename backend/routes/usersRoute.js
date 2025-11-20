const express=require('express')
const { getAllUsersContr, getUserByIdContr, updateUserContr, uploadUserProfilePhotoCtrl, deleteUserCtrl } = require('../controllers/usersController')
const { verifyToken, verifyTokenAndIsAdmin, verifyTokenAndOnlyUser, verifyTokenAndOnlyUserOrAdmin } = require('../middlewares/verifyToken')
const validateId=require("../middlewares/validateId")
const photoUpload = require('../middlewares/uploadPhoto')
const router=express.Router()

router.route('/profile')
.get(verifyTokenAndIsAdmin,getAllUsersContr)

router.route('/profile/:id')
.get(validateId,getUserByIdContr)
.put(validateId,verifyTokenAndOnlyUser,updateUserContr)
.delete(validateId,verifyTokenAndOnlyUserOrAdmin,deleteUserCtrl)
router.route('/profile/profile-photo-upload')
.post(verifyToken,photoUpload.single("image"),uploadUserProfilePhotoCtrl)
module.exports=router