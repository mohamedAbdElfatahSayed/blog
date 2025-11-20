const { text } = require("express");
const Joi = require("joi");
const { default: mongoose } = require("mongoose");

const CommentSchema=new mongoose.Schema({
    text:{
        type:String,
        required:true,
        trim:true,
    
    
    },
       user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
       ref:"User"
    },
       postId:{
        type:mongoose.Schema.Types.ObjectId,
        require:true,
        ref:"Post"
       
    },
    username:{
        type:String,
        require:true
    }
   
},{timestamps:true})

const Comment=mongoose.model("Comment",CommentSchema)
function validateCreateComment(obj){
      const schema =Joi.object({
        postId:Joi.string().required(),
        text:Joi.string().trim().required(),
      
      })
      return schema.validate(obj)
}



function validateUpdateComment(obj){
      const schema =Joi.object({
        text:Joi.string().trim(),
      
      })
      return schema.validate(obj)
}

module.exports={
    Comment,validateCreateComment,validateUpdateComment
}