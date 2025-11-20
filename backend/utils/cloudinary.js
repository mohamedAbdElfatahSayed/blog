const cloudinary=require('cloudinary')
cloudinary.config({
    cloud_name:process.env.NAME_KEY,
    api_key:process.env.API_KEY,
    api_secret:process.env.KEY_SECRET
})


const cloudinaryUploadImage=async(pathImage)=>{
    try {
        const data=await cloudinary.uploader.upload(pathImage,{
            resource_type:"auto"
        })
        return data;
    } catch (error) {
        return error
    }
}
const cloudinaryRemoveImage=async(publicImageId)=>{
    try {
        const result=await cloudinary.uploader.destroy(publicImageId)
        return result;
    } catch (error) {
        return error
    }
}
const cloudinaryRemoveMultipleImage=async(publicImageIds)=>{
    try {
        const result=await cloudinary.v2.api.delete_resources(publicImageIds)
        return result;
    } catch (error) {
        return error
    }
}
module.exports={
    cloudinaryUploadImage,
    cloudinaryRemoveImage,
    cloudinaryRemoveMultipleImage
}