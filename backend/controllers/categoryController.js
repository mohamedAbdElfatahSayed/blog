const asyncHandler = require("express-async-handler")
const { validateCreateCotegory, Category } = require("../models/categoryModels")
const { User } = require("../models/userModels")

/***-------------------------
 * @desc  create  category
 * @method post
 * @router api/categories
 * @access private only admin 
 *--------------------------*/

module.exports.createCategoryCrtl = asyncHandler(async (req, res) => {
    const { error } = validateCreateCotegory(req.body)
    if (error) {
        return res.status(400).json({ message: error.details[0].message })
    }
    const user=await User.findById(req.user.id)
    if(!user){
        return res.status(400).json({message:"user not found"})
    }
    const category = await Category.create({
        title:req.body.title,
        user:req.user.id
    })
    res.status(201).json(category)
})

/***-------------------------
 * @desc get all  categories
 * @method get
 * @router api/categories
 * @access public 
 *--------------------------*/

module.exports.getAllCategoryCrtl = asyncHandler(async (req, res) => {

    const categories = await Category.find().populate("user")
    if (!categories) {
        return res.status(400).json({ message: "not found categories" })
    }
    res.status(200).json(categories)
})

/***-------------------------
 * @desc get all  categories
 * @method get
 * @router api/categories
 * @access public 
 *--------------------------*/

module.exports.getAllCategoryCrtl = asyncHandler(async (req, res) => {

    const categories = await Category.find().populate("user",["-password"])
    if (!categories) {
        return res.status(400).json({ message: "not found categories" })
    }
    res.status(200).json(categories)
})


/***-------------------------
 * @desc get all  categories
 * @method get
 * @router api/categories
 * @access public 
 *--------------------------*/

module.exports.deleteCategoryCrtl = asyncHandler(async (req, res) => {

    const category = await Category.findById(req.params.id)
    if (!category) {
        return res.status(400).json({ message: "not found categories" })
    }
    await Category.findByIdAndDelete(req.params.id)
    res.status(200).json({message:"category is deleted"})
})
/***-------------------------
 * @desc get all  categories
 * @method get
 * @router api/categories
 * @access public 
 *--------------------------*/

module.exports.updateCategoryCrtl = asyncHandler(async (req, res) => {

    const category = await Category.findById(req.params.id)
    if (!category) {
        return res.status(400).json({ message: "not found categories" })
    }
   const newCategory= await Category.findByIdAndUpdate(req.params.id,{
    $set:{
        title:req.body.title
    }},{new:true})
    res.status(200).json(newCategory)
})