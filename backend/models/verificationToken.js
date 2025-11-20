// const Joi = require("joi")
// const mongoose =require("mongoose")

// const VerificationTokenSchema=new mongoose.Schema({
//     userId:{
//         type:mongoose.Schema.Types.ObjectId,
//         ref:"User",
//         required:true
//     },
//     token:{
//         type:String,
//         required:true
//     }

// },{timestamps:true})


// const VerificationToken=mongoose.model("VerificationToken",VerificationTokenSchema)


// module.exports=VerificationToken
const mongoose = require("mongoose");

const VerificationTokenSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    token: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        index: { expires: "1h" }  // delete automatically after 1 hour
    }
}, { timestamps: true });

module.exports = mongoose.model("VerificationToken", VerificationTokenSchema);
