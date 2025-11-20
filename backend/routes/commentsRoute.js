const express=require('express')
const router = require('./usersRoute')
const { verifyToken, verifyTokenAndIsAdmin } = require('../middlewares/verifyToken')
const { createCommentCrtl, getAllCommentsCrtl, getCommentById, deleteCommentCrtl, updateCommentCrtl } = require('../controllers/commentsController')
const validateId = require('../middlewares/validateId')
express.Router()



router.route('/')
.post(verifyToken,createCommentCrtl)
.get(verifyTokenAndIsAdmin,getAllCommentsCrtl)
router.route('/:id')
.get(validateId,verifyToken,getCommentById)
.delete(validateId,verifyToken,deleteCommentCrtl)
.put(validateId,verifyToken,updateCommentCrtl)


module.exports=router