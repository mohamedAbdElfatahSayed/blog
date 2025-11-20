const path =require("path")
const multer=require("multer")


const photoStorage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,path.join(__dirname,'../images'))
    },
    filename:function(req,file,cb){
        if(file){
        cb(null,new Date().toISOString().replace(/:/g,"-")+file.originalname)
        }else{
            cb(null,false)
        }
    }
})

//middleware
const photoUpload=multer({
    storage:photoStorage,
    fileFilter:function(req,file,cb){
        if(file.mimetype.startsWith("image")){
            cb(null,true)

        }else{
            cb({message:"unsupporded file format"},false)
        }
    },
    limits:{fieldSize:1024*1024*5}

})



module.exports=photoUpload;
