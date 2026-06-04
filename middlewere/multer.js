
import fs from "fs"
import multer from "multer";
import path from "path";


let uploadDir = path.join(process.cwd(), 'upload')
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir,{recursive:true})
}

let title = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, uploadDir)
    },
    filename : function(req,file,cb) {
        cb (null, file.originalname);

    },
});



let upload = multer({ storage:title});
export default upload

