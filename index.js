import express from "express";
import upload from"./middlewere/multer.js";
let app = express()
app.set("view engine","ejs")
import {v2 as cloudinary} from 'cloudinary'


app.get("/title",(req,res)=>{
    res.render("title")
})

app.post("/title", upload.single("img1"),(req,res)=>{
    const title =req.body.title;
    const desc =req.body.desc;
res.send(`Data mil gya hai!: Title:${title}, Desc:${desc}`);

    console.log(req.body)
})

cloudinary.config({
    cloud_name: "duazlmzkz",
    api_key: "742116487723591",
    api_secret: "KHSTK-HmXitLGFDafD_vdfgoXXk",
});


app.get("/cloudinary",(req,res)=>{
    res.render("cloudinary")
})
const imageUrls =[]
app.post("/cloudinary",upload.array("img2" ,5) ,async (req,res)=>{
  for (let file of req.files){
    const result =await
    cloudinary.uploader.upload(file.path);
    imageUrls.push(result.secure_url)
  } 
console.log("uploaded urls:", imageUrls);
res.send("files upload ho gaye hain urls: " + imageUrls.join(", "));
   
})
 





app.listen(8000,()=>{
    console.log("port is runing")
})