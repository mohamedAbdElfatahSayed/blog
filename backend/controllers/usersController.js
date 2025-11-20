const asyncHandler = require('express-async-handler')
const path = require("path")
const fs = require('fs')
const { User, validateUpdateUser } = require('../models/userModels')
const { cloudinaryUploadImage, cloudinaryRemoveImage, cloudinaryRemoveMultipleImage } = require('../utils/cloudinary')
const { Post } = require('../models/postModels')
const { Comment } = require('../models/commentsModels')
/***---------------------------
 * @desc get all users
 * @method get
 * @router api/users
 * @access private
 *-----------------------------*/
module.exports.getAllUsersContr = asyncHandler(async (req, res) => {

    const users = await User.find().select("-password")
    res.status(200).json(users)
})

/***---------------------------
 * @desc get  user by id
 * @method get
 * @router api/users/profile/:id
 * @access public
 *-----------------------------*/
module.exports.getUserByIdContr = asyncHandler(async (req, res) => {

    const user = await User.findById(req.params.id).select("-password").populate("posts")
    if (!user) {
        return res.status(400).json({ message: "user is not found" })
    }
    res.status(200).json(user)
})
/***---------------------------
 * @desc update users
 * @method put
 * @router api/users/profile/:id
 * @access private
 *-----------------------------*/
module.exports.updateUserContr = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id)
    if (!user) {
        return res.status(401).json({ message: "user not found" })
    }
    const { error } = validateUpdateUser(req.body)
    if (error) {
        return res.status(400).json({ message: error.details[0].message })
    }
    if (req.body.password) {
        const salt = await bcrypt.genSalt(10)
        req.body.password = await bcrypt.hash(req.body.password, salt)
    }
    const userUpdate = await User.findByIdAndUpdate(req.params.id, {
        $set: {
            username: req.body.username,
            password: req.body.password,
            bio: req.body.bio

        }
    }, { new: true }).select("-password").populate("posts")

    res.status(200).json(userUpdate)

})

/***---------------------------
 * @desc upload users image
 * @method put
 * @router api/users/profile/profile-photo-upload
 * @access private
 *-----------------------------*/
module.exports.uploadUserProfilePhotoCtrl = asyncHandler(async (req, res) => {
    const pathImage = path.join(__dirname, `../images/${req.file.filename}`)
    const result = await cloudinaryUploadImage(pathImage)
    const user = await User.findById(req.user.id)
    if (user.profilePhoto.publicId !== null) {
        await cloudinaryRemoveImage(user.profilePhoto.publicId)
    }
    user.profilePhoto = {
        url: result.secure_url,
        publicId: result.public_id
    }
    await user.save()
    res.status(200).json({
        message: "photo uplaod successfully", url: result.secure_url,
        publicId: result.public_id
    });
    fs.unlinkSync(pathImage)
})

/***---------------------------
 * @desc delete  user
 * @method delete
 * @router api/users/profile/:id
 * @access private user himself or admin
 *-----------------------------*/

module.exports.deleteUserCtrl = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id)
    if (!user) {
        return res.status(400).json({ message: "user not found" })
    }  
    //get posts from db
    const posts = await Post.find({ user: user._id })
    //get array from public ids for image
    const publicIds = posts?.map((post) => post.image.publicId)
    //remove all images for posts
    if (publicIds.length > 0) {
        await cloudinaryRemoveMultipleImage(publicIds)

    }
    //delete image profile from cloudinary
    if (user.profilePhoto.publicId){

        await cloudinaryRemoveImage(user.profilePhoto.publicId)
    }

        //delete posts profile 

    await Post.deleteMany({ user: user._id })
            //delete comments profile 

    await Comment.deleteMany({ user: user._id })
          //delete user profile 

    await User.findByIdAndDelete(req.params.id)
    res.status(200).json({ message: "user is deleted" })
})
