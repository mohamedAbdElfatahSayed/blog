const asyncHandler = require('express-async-handler')
const bcrypt=require('bcryptjs')
const { User, validateRegisterUser, validateLoginUser }=require("../models/userModels");
const VerificationToken = require('../models/verificationToken');
const crypto=require('crypto')
const sendEmail=require('../utils/sendingEmail');
/***-------------------------
 * @desc Rgister user
 * @method post
 * @router api/auth/rgister
 * @access public
 *--------------------------*/
module.exports.registerUserContr=asyncHandler(async(req,res)=>{
  const {error}=  validateRegisterUser(req.body)
  if(error){
    console.log(error.details[0].message)
    return res.status(400).json({message:error.details[0].message})
  }
  let user=await User.findOne({email:req.body.email})
  if(user){
    return res.status(403).json({message:"user alread bean exist"})
  }
  const salt=await bcrypt.genSalt(10)
  const hashPassword=await bcrypt.hash(req.body.password,salt)
   user=new User({
    username:req.body.username,
    email:req.body.email,
    isAccountVerified:req.body.isAccountVerified,
    password:hashPassword
   })
   await user.save();
  //  create to verificationToken and save to data base
  //  const verificationToken=new VerificationToken({
  //    userId:user._id,
  //    token:crypto.randomBytes(32).toString('hex')
  //  })

  //  await verificationToken.save()
    const verificationToken=new VerificationToken({ 
    userId:user._id,
    token:crypto.randomBytes(32).toString('hex'),
        expiresAt: Date.now() + 1000 * 60 * 60 // 1 hour

   })
   console.log("good")
   await verificationToken.save() 
   

   //create link
   const link=`http://localhost:3000/users/${user._id}/verify/${verificationToken.token}`
   //html template
   const htmlTemplate=
   `<div>
   <p>check to the link blow to verify your email
   </p>
   <a href=${link}>Verify your email</a>
   </div>
   `
   //send email
   await sendEmail(user.email,"verify your email",htmlTemplate)
    
    res.status(201).json({message:"we send to email , pleas please verify your email address"})
})

/***
 * @desc login user
 * @method post
 * @router api/auth/login
 * @access public
 */
module.exports.loginUserContr = asyncHandler(async (req, res) => {
  // Validate
  const { error } = validateLoginUser(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  // Is user exist
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(401).json({ message: "invalid email or password" });
  }

  // Check password
  const isPasswordMatched = await bcrypt.compare(
    req.body.password,
    user.password
  );
  if (!isPasswordMatched) {
    return res.status(401).json({ message: "invalid email or password" });
  }

  // Send verify email if not verified
  if (!user.isAccountVerified) {
    let verificationToken = await VerificationToken.findOne({
      userId: user._id,
    });

    if (!verificationToken) {
      verificationToken = new VerificationToken({
        userId: user._id,
        token: crypto.randomBytes(32).toString("hex"),
        expiresAt: Date.now() + 1000 * 60 * 60, // 1 hour
      });
      await verificationToken.save();
    }

    const link = `http://localhost:3000/users/${user._id}/verify/${verificationToken.token}`;

    const htmlTemplate = `
      <div>
        <p>Check the link below to verify your email:</p>
        <a href="${link}">Verify your email</a>
      </div>
    `;

    await sendEmail(user.email, "verify your email", htmlTemplate);

    // STOP execution here!!  
    return res.status(400).json({
      message:
        "We sent a verification link to your email, please verify your email address",
    });
  }

  // Create token
  const token = user.genrateAuthToken();

  // Response
  return res.status(200).json({
    _id: user._id,
    isAdmin: user.isAdmin,
    profilePhoto: user.profilePhoto,
    token,
    username: user.username,
    email: user.email,
  });
});

/***
 * @desc verify user email
 * @method get
 * @router api/auth/:userId/verify/:token
 * @access public
 */
module.exports.verifyUserEmailContr=asyncHandler(async(req,res)=>{
  const user=await User.findById(req.params.userId)
  if(!user){
    return res.status(400).json({message:"invalid link"});
  }

    const verificationToken=await VerificationToken.findOne({userId:user._id,token:req.params.token})
    if(!verificationToken){
        return res.status(400).json({message:"invalid link or expired"})
    }
    user.isAccountVerified=true;
    await user.save();

   await verificationToken.deleteOne();



    res.status(200).json({message:"email verified seccussfuly"})


  } )




  /***
 * @desc verify user email
 * @method delete
 * @router api/auth/verified
 * @access public
 */
module.exports.verifyDeletedCtrl=asyncHandler(async(req,res)=>{
     const verificationTokenA=await VerificationToken.find()
     if(verificationTokenA.length<1){
      return res.status(400).json({message:"not find verified email"})
     }
       await VerificationToken.deleteMany()
     res.status(200).json({message:"all verified is deleted"})


  } )
