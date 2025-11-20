const Joi = require("joi");
const { default: mongoose } = require("mongoose");

const PostSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
        minlength:2,
        maxlength:200
    },
       description:{
        type:String,
        required:true,
        trim:true,
        minlength:2,
    },
       user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
       ref:"User"
    },
       category:{
        type:String,
        require:true,
       
    },
    image:{
        type:Object,
        default:{
            url:"",
            publicId:null
        }
    },
    likes:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
             
        }
    ]

},{timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})
PostSchema.virtual("comments",{

    ref:"Comment",
    foreignField:"postId",
    localField:"_id"
})
const Post=mongoose.model("Post",PostSchema)
function validateCreatePost(obj){
      const schema =Joi.object({
        title:Joi.string().trim().min(2).max(200).required(),
        description:Joi.string().trim().min(2).required(),
        category:Joi.string().required()
      })
      return schema.validate(obj)
}



function validateUpdatePost(obj){
      const schema =Joi.object({
        title:Joi.string().trim().min(2).max(200),
        description:Joi.string().trim().min(2),
        category:string()
      })
      return schema.validate(obj)
}

module.exports={
    Post,validateCreatePost,validateUpdatePost
}