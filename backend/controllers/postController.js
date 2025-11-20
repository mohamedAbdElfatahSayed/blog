const asyncHandler = require("express-async-handler")
const path = require("path")
const fs = require("fs")

const { validateCreatePost, Post } = require("../models/postModels")
const { cloudinaryUploadImage, cloudinaryRemoveImage } = require("../utils/cloudinary")
const { Comment } = require("../models/commentsModels")

/***-------------------------
 * @desc create new post
 * @method post
 * @router api/posts
 * @access private admin or user himself
 *--------------------------*/
module.exports.createPostCtrl = asyncHandler(async (req, res) => {
    try {
        const { title, description, category } = req.body
        //validation
        const { error } = validateCreatePost(req.body)
        if (error) {
            return res.status(400).json({ message: error.details[0].message })
        }   
        //image upload to cloudinary
        let result;
        if (req.file) {
            result = await cloudinaryUploadImage(req.file.path)
        }
        const post = await Post.create({
            title,
            description,
            category,
            user: req.user.id,
            image: {
                url: result.secure_url,
                publicId: result.public_id
            }
        })
        res.status(201).json({ message: "create post is successfull", post })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "server error" })
    }
})
 

/***-------------------------
 * @desc get all posts
 * @method get
 * @router api/posts
 * @access private admin or user himself
 *--------------------------*/


module.exports.getAllPostsCrtl=asyncHandler(async(req,res)=>{
    const  POST_PER_PAGE=3;
    const {pageNumber,category}=req.query;
     let posts;
    if(pageNumber){
         posts  =await Post.find()
         .skip((pageNumber-1)*POST_PER_PAGE)
         .limit(POST_PER_PAGE)
         .populate("user")

    }else if(category){
       posts=await Post.find({category}) 
    }else{
     posts=await Post.find().sort({createdAt: -1}).populate("user",["-password"])

    }
    res.status(200).json(posts)
})

/***-------------------------
 * @desc get all posts
 * @method get
 * @router api/posts
 * @access private admin or user himself
 *--------------------------*/


module.exports.getPostCount=asyncHandler(async(req,res)=>{

    const posts=await Post.countDocuments()
    if(!posts){
        return res.status(400).json({message:"no posts found"})
    }


    res.status(200).json(posts)
})

/***-------------------------
 * @desc get one  posts
 * @method get
 * @router api/posts
 * @access private admin or user himself
 *--------------------------*/

module.exports.getPostById=asyncHandler(async(req,res)=>{
    const post=await Post.findById(req.params.id)
    .populate("user",["-password"])
    .populate("comments")
    if(!post ){
        return res.status(400).json({message:"not found post "})
    }
   res.status(200).json(post)
})

/***-------------------------
 * @desc delete  post
 * @method delete
 * @router api/posts/:id
 * @access private admin or user himself
 *--------------------------*/

module.exports.deletePost=asyncHandler(async(req,res)=>{
    const post=await Post.findById(req.params.id)
    if(!post ){
        return res.status(400).json({message:"  post not found "})
    }
    if(post.user.isAdmin || req.user.id===post.user.toString()){
        await Post.findByIdAndDelete(req.params.id)
        await cloudinaryRemoveImage(post.image.publicId)
        await Comment.deleteMany({postId:post._id})
            res.status(200).json({message:" post is deleted"})


    }else{
            res.status(200).json({message:" you not admin or owner Post, forbidden "})

    }
})

/***-------------------------
 * @desc delete  post
 * @method delete
 * @router api/posts/:id
 * @access private admin or user himself
 *--------------------------*/

module.exports.deleteAllPosts=asyncHandler(async(req,res)=>{
    await Post.deleteMany()
    res.status(200).json({message:"all posts is deleted"})
})

/***-------------------------
 * @desc update  post
 * @method put
 * @router api/posts/:id
 * @access private user himself
 *--------------------------*/

module.exports.updatePostCrtl=asyncHandler(async(req,res)=>{
    const post=await Post.findById(req.params.id)
    if(!post ){
        return res.status(400).json({message:"  post not found "})
    }
    if(req.user.id!==post.user.toString()){
        if(!post ){
        return res.status(400).json({message:"  you do not have update on this post "})
    }
    }
    const newPost=await Post.findByIdAndUpdate(req.params.id,{
        $set:{
            title:req.body.title,
            description:req.body.description,
            category:req.body.category
        }
    },{new:true});
    res.status(200).json(newPost)
})
/***-------------------------
 * @desc update  post
 * @method put
 * @router api/posts/post-photo/:id
 * @access private user himself
 *--------------------------*/
module.exports.updatePostPhotoCrtl=asyncHandler(async(req,res)=>{
    console.log(req.file)
    if(!req.file ){
        return res.status(400).json({message:"  image not provided "})
    }
   const post=await Post.findById(req.params.id)

    if(req.user.id!==post.user.toString()){
        if(!post ){
        return res.status(400).json({message:"  you do not have update on this post "})
    }
    }
     await cloudinaryRemoveImage(post.image.publicId)
     const pathImage=path.join(__dirname,`../images/${req.file.filename}`)
    const result= await cloudinaryUploadImage(pathImage)
    const updatePost=await Post.findByIdAndUpdate(req.params.id,{
        $set:{
            image:{
                url:result.secure_url,
                publicId:result.public_id
            }
        }
    },{new:true}).populate("user",["-password"])
    res.status(200).json(updatePost)
    fs.unlinkSync(pathImage)
})


/***-------------------------
 * @desc update likes in  post
 * @method put
 * @router api/posts/likes/:id
 * @access private user himself
 *--------------------------*/
module.exports.toggelLikesPost=asyncHandler(async(req,res)=>{
    const loginUser=req.user.id;
    const{id:postId}=req.params;
    let post =await Post.findById(postId)
    if(!post){
        return res.status(400).json({message:"post not found"})
    }
    //do like or no like
    const isPostAleadyLiked=post.likes.find((user)=>user.toString()===loginUser)
    if(isPostAleadyLiked){
        post=await Post.findByIdAndUpdate(postId,{
            $pull:{
                likes:loginUser
            }
        })
    }else{
        post=await Post.findByIdAndUpdate(postId,{
            $push:{
                likes:loginUser
            }
        })
    }
    res.status(200).json(post)
})


module.exports.toggleLikesCtrl=asyncHandler(async(req ,res)=>{
  const loggedUser=req.user.id
  const {id:postId}=req.params;
  let post=await Post.findById(postId)
  if(!post){
    res.status(403).json({message:"not found post"})
  }
  const isPostAlreadyLikeed=post.likes.find(user=>user.toString()===loggedUser)
 console.log(isPostAlreadyLikeed)
 if(isPostAlreadyLikeed){
  post=await Post.findByIdAndUpdate(postId,{
    $pull:{likes:loggedUser}
  },{new:true})
 }else{
  post=await Post.findByIdAndUpdate(postId,{
    $push:{likes:loggedUser}
  },{new:true})

 }
  res.status(200).json(post)
})