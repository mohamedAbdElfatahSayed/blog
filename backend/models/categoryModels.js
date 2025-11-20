const Joi = require("joi")
const { types } = require("joi")
const mongoose =require("mongoose")

const CategorySchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:{
        type:String,
        trim:true,
        required:true
    }

},{timestamps:true})


const Category=mongoose.model("Category",CategorySchema)

function validateCreateCotegory(obj){
      const schema =Joi.object({
        title:Joi.string().trim().required(),
         
      
      })
      return schema.validate(obj)
}

function validateUpdateCotegory(obj){
      const schema =Joi.object({
        title:Joi.string().trim(),
      
      })
      return schema.validate(obj)
}

module.exports={
    Category,validateCreateCotegory,validateUpdateCotegory
}