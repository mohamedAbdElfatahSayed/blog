const { default: mongoose } = require("mongoose")

module.exports=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL_CLOUD)
        
    } catch (error) {
        console.log("failed in connected to database ",error)
    }
}