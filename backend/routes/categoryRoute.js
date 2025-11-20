const { createCategoryCrtl, getAllCategoryCrtl, deleteCategoryCrtl, updateCategoryCrtl } = require("../controllers/categoryController")
const { verifyTokenAndIsAdmin, verifyToken } = require("../middlewares/verifyToken")
const validateId = require('../middlewares/validateId')
const router=require("express").Router()

router.route('/')
.post(verifyTokenAndIsAdmin,createCategoryCrtl)
.get(getAllCategoryCrtl)
router.route('/:id')
.delete(validateId,deleteCategoryCrtl)
.put(validateId,verifyTokenAndIsAdmin,updateCategoryCrtl)

module.exports=router