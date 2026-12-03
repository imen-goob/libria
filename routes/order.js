const express=require("express");
const Order = require("../models/order");
const Product = require("../models/product");
const isAuth=require("../middleware/isAuth");
const orderRouter=express.Router();

//add order (valider la commande) : le client envoie seulement les ids des livres

orderRouter.post("/add", isAuth, async(req, res)=>{
    try {
        const ids=req.body.products;
        if(!ids || ids.length===0) return res.status(400).send({msg:"Le panier est vide"});
        // on relit les livres dans la base : le prix vient de la base, pas du client
        let books=await Product.find({_id:{$in:ids}});
        if(books.length!==ids.length) return res.status(400).send({msg:"Un livre n'existe plus"});
        let outOfStock=books.find((b)=>b.stock<1);
        if(outOfStock) return res.status(400).send({msg:`"${outOfStock.title}" n'est plus disponible`});
        let total=books.reduce((sum, b)=>sum+b.price, 0);
        let neworder=new Order({user:req.user._id, products:ids, total:Math.round(total*100)/100});
        let result=await neworder.save();
        // on diminue le stock de chaque livre
        for(const b of books){ await Product.findByIdAndUpdate(b._id, {$inc:{stock:-1}}) }
        // populate : remplace les ids des livres par les vrais livres (pour la page de confirmation)
        let full=await Order.findById(result._id).populate("products");
        res.status(201).send({order:full, msg:"Commande validée !"})
    } catch (error) {
        console.log(error);
        res.status(500).send({msg:"Erreur serveur"})
    }
})


module.exports=orderRouter;
