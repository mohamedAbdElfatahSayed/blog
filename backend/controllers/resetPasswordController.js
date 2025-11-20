const asyncHandler = require('express-async-handler')
const bcrypt=require('bcryptjs')
const { User, validateRegisterUser, validateLoginUser, validateNewPassword, validateEmail }=require("../models/userModels");
const VerificationToken = require('../models/verificationToken');
const crypto=require('crypto')
const sendEmail=require('../utils/sendingEmail');


/***-------------------------
 * @desc reset password user link
 * @method post
 * @router api/password/reset-password-link
 * @access public
 *--------------------------*/


module.exports.sendResetPasswordLinkCtr=asyncHandler(async(req,res)=>{
    const {error}=validateEmail(req.body)
    if(error){
        return res.status(400).json({message:error.details[0].message})
    }
    const user=await User.findOne({
        email:req.body.email
    })
    if(!user){
        return res.status(400).json({message:"user not found ,email is not found"})
    }
    //create verification token
    let verificationToken=await VerificationToken.findOne({
        userId:user._id
    })
    if(!verificationToken){
        verificationToken =new VerificationToken({
            userId:user._id,
            token:crypto.randomBytes(32).toString('hex'),
            expiresAt: Date.now() + 1000 * 60 * 60 // 1 hour

        })
        await verificationToken.save()
    }
    const link=`http://localhost:3000/reset-password/${verificationToken.userId}/${verificationToken.token}`;
    const htmlTemplate=`<a href="${link}">Click Here to Reset youer password</a>`
    await sendEmail(user.email,"Reset Your Password",htmlTemplate);

    res.status(200).json({message:"reset password link is sent to your email,please check your inbox"})
})


/***-------------------------
 * @desc get reset password user
 * @method get
 * @router api/password/reset-password/:userId/:token
 * @access public
 *--------------------------*/


module.exports.getResetPasswordLinkCtr=asyncHandler(async(req,res)=>{
    const user=await User.findById(req.params.userId)
    if(!user){
        return res.status(400).json({message:"invalid link" })
    }
    let verificationToken=await VerificationToken.findOne({
        userId:user._id,
        token:req.params.token
            })

    if(!verificationToken){
       verificationToken=new VerificationToken({
        userId:user._id,
        token:crypto.randomBytes(32).toString("hex"),
        expiresAt: Date.now() + 1000 * 60 * 60 // 1 hour
       })
       await verificationToken.save()
    }
    res.status(200).json({message:"valid Url"})
})

/***-------------------------
 * @desc reset password user
 * @method post
 * @router api/password/reset-password-link
 * @access public
 *--------------------------*/


module.exports.resetPasswordLinkCtr=asyncHandler(async(req,res)=>{
    const {error}=validateNewPassword(req.body)
    if(error){
        return res.status(400).json({message:error.details[0].message})
    }
    const user=await User.findById(req.params.userId)
    if(!user){
        return res.status(400).json({message:"invalid link"})
    }
    const verificationToken=await VerificationToken.findOne({
        userId:user._id,
        token:req.params.token
         })
    if(!verificationToken){
        return res.status(400).json({message:"invalid link"})
            }
    if(!user.isAccountVerified){
        user.isAccountVerified=true;
    }
    const salt=await bcrypt.genSalt(10)
    const hashPassword=await bcrypt.hash(req.body.password,salt)
    user.password=hashPassword;
    await user.save();
    await verificationToken.deleteOne();

    res.status(200).json({message:"password reset successful"})

})