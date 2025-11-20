const Joi = require("joi");
const passwordComplexity=require('joi-password-complexity')
const { default: mongoose } = require("mongoose");
const jwt=require('jsonwebtoken')
const UserSchema=new mongoose.Schema({
    username:{
        type:String,
        require:true,
        trim:true,
        minlength:2,
        maxlength:100
    },
     email:{
        type:String,
        require:true,
        trim:true,
        minlength:2,
        maxlength:100,
        unique:true
    }, 
       password:{
        type:String,
        require:true,
        trim:true,
        minlength:2,
    },
    profilePhoto:{
        type:Object,
        default:{
            url:"https://cdn.pixabay.com/photo/2013/07/12/12/18/user-145538_1280.png",
            publicId:null
        }
       
    },
     bio:{
            type:String
        },
    isAdmin:{
            type:Boolean,
            default:false

        },
    isAccountVerified:{
      type:Boolean,
      default:false
    }


    
},{
    timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})
UserSchema.virtual("posts",{
   ref:"Post",
   foreignField:"user",
   localField:"_id"
})
UserSchema.methods.genrateAuthToken=function(){
    return jwt.sign({id:this._id,isAdmin:this.isAdmin},process.env.SECRET_KEY,{
        expiresIn:"30d"
    })
}
const User=mongoose.model("User",UserSchema)
 function validateRegisterUser(obj){
    const schema=Joi.object({
        username:Joi.string().trim().min(2).max(100).required(),
        email:Joi.string().trim().min(5).max(100).required().email(),
        password:passwordComplexity().required(),
    })
    return schema.validate(obj)
 }
  function validateLoginUser(obj){
    const schema=Joi.object({
        email:Joi.string().trim().min(5).max(100).required().email(),
        password:Joi.string().trim().min(8).max(100).required(),
    })
    return schema.validate(obj)
 }
   function validateUpdateUser(obj){
    const schema=Joi.object({
                username:Joi.string().trim().min(2).max(100),
        password:passwordComplexity(),
        bio:Joi.string()

    })
    return schema.validate(obj)
 }
   function validateEmail(obj){
    const schema=Joi.object({
        email:Joi.string().trim().min(5).max(100).required().email(),
    })
    return schema.validate(obj)
 }
   function validateNewPassword(obj){
    const schema=Joi.object({
        password:passwordComplexity().required(),
    })
    return schema.validate(obj)
 }
module.exports={
    User,validateRegisterUser,validateLoginUser,validateUpdateUser,validateEmail,validateNewPassword
}