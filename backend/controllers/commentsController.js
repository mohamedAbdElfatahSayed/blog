const asyncHandler = require("express-async-handler")
const { validateCreateComment, validateUpdateComment } = require("../models/commentsModels")
const { User } = require("../models/userModels")
const { Comment } = require("../models/commentsModels")
const { Post } = require("../models/postModels")
/***-------------------------
 * @desc create new comment
 * @method post
 * @router api/comments
 * @access public 
 *--------------------------*/
module.exports.createCommentCrtl = asyncHandler(async (req, res) => {
    const { error } = validateCreateComment(req.body)
    if (error) {
        return res.status(400).json({ message: error.details[0].message })
    }
    const postId = req.body.postId
        const post = await Post.findById(postId)
        if (!post) {
            return res.status(400).json({ message: "post not found" })
        }
    const profile = await User.findById(req.user.id);
    if (!profile) {
        return res.status(400).json({ message: "user not found" })
    }
    const comment = await Comment.create({
        postId: req.body.postId,
        text: req.body.text,
        user: req.user.id,
        username: profile.username
    })


    res.status(200).json(comment)
})

/***-------------------------
 * @desc get comments
 * @method get
 * @router api/comments
 * @access public login user
 *--------------------------*/
module.exports.getAllCommentsCrtl = asyncHandler(async (req, res) => {

    const comment = await Comment.find().populate("user", ["-password"]).populate("postId")


    res.status(200).json(comment)
})

/***-------------------------
 * @desc get comments
 * @method get
 * @router api/comments
 * @access public login user
 *--------------------------*/
module.exports.getCommentById = asyncHandler(async (req, res) => {

    const comment = await Comment.findById(req.params.id).populate("user", ["-password"]).populate("postId")
    if (!comment) {
        return res.status(400).json({ message: "not found comment" })
    }

    res.status(200).json(comment)
})


/***-------------------------
 * @desc get comments
 * @method get
 * @router api/comments/:id
 * @access private   admin or user himself
 *--------------------------*/
module.exports.deleteCommentCrtl = asyncHandler(async (req, res) => {

    const comment = await Comment.findById(req.params.id)
    if (!comment) {
        return res.status(400).json({ message: "not found comment" })
    }
    if (comment.user.isAdmin || req.user.id === comment.user.toString()) {
        await Comment.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: "comment is deleted" })
    } else {
        return res.status(403).json({ message: "access denied forbidden" })
    }


})

/***-------------------------
 * @desc update comments
 * @method put
 * @router api/comments/:id
 * @access private owner himself
 *--------------------------*/
module.exports.updateCommentCrtl = asyncHandler(async (req, res) => {
    const { error } = validateUpdateComment(req.body)
    if (error) {
        return res.status(400).json({ message: error.details[0].message })
    }
    const comment = await Comment.findById(req.params.id)
    if (!comment) {
        return res.status(400).json({ message: "not found comment" })
    }
    if (req.user.id !== comment.user.toString()) {
        return res.status(403).json({ message: "access denied forbidden" })


    }
    const updateComment = await Comment.findByIdAndUpdate(req.params.id, {
        $set: {
            text: req.body.text
        }
    }, { new: true })
    res.status(200).json(updateComment)

})