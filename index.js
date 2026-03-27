let express = require("express");
let mongoose = require("mongoose");
let port = 4000
let body = require("body-parser");
let app = express();
let bcrypt = require("bcrypt");
let cors = require("cors");
app.use(cors())
app.use(body.json())

mongoose.connect("mongodb+srv://practice:Poovi123@cluster0.gvocsog.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("db connected")
})
let product = mongoose.model("product",{
    name:String,
    description:String,
    image:String,
    price:Number
})
app.use((req, res, next) => {
  res.set({
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    "Pragma": "no-cache",
    "Expires": "0",
    "Surrogate-Control": "no-store"
  });
  next();
});
app.post("/product",async(req,res)=>{
     console.log("Test");
    console.log("BODY:", req.body); 
    let {name,description,image,price}=req.body
    console.log(req.body);

    let data = new product({name,description,image,price})
    await data.save()
    res.json({msg:"data posted",data})
})

app.get("/list",async(req,res)=>{
      console.log("backend");
    let data = await product.find()
    res.json({msg:"data saved",data})
})
app.get("/gets",async(req,res)=>{
      console.log("backend");
    let data = await product.find()
    res.json({msg:"data saved",data})
})
app.listen(port,()=>{
    console.log("server is running on the port", port)
})
