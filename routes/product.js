const express=require("express");
const Product = require("../models/product");
const productRouter=express.Router();

//get all products

productRouter.get("/", async(req, res)=>{
    try {
        let result=await Product.find();
        res.send({products:result, msg:"all products"})
    } catch (error) {
        console.log(error)
    }
})

//get product by id

productRouter.get("/:id", async(req, res)=>{
    try {
        let result=await Product.findById(req.params.id);
        res.send({product:result, msg:"one product"})
    } catch (error) {
        console.log(error)
    }
})


module.exports=productRouter;
