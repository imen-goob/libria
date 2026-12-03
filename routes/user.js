const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const User = require("../models/user");
const isAuth=require("../middleware/isAuth");
const userRouter=express.Router();

// fonction qui crée le token JWT
const createToken=(user)=>jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:"7d"});

//register (inscription)

userRouter.post("/register", async(req, res)=>{
    try {
        const {name, email, password}=req.body;
        if(!name || !email || !password) return res.status(400).send({msg:"Tous les champs sont obligatoires"});
        if(password.length<6) return res.status(400).send({msg:"Mot de passe : 6 caractères minimum"});
        let found=await User.findOne({email});
        if(found) return res.status(400).send({msg:"Cet email existe déjà"});
        // on hache le mot de passe avant de l'enregistrer
        let hashed=await bcrypt.hash(password, 10);
        let newuser=new User({name, email, password:hashed});
        let result=await newuser.save();
        res.send({user:{_id:result._id, name:result.name, email:result.email}, token:createToken(result), msg:"Compte créé avec succès"})
    } catch (error) {
        console.log(error);
        res.status(500).send({msg:"Erreur serveur"})
    }
})

//login (connexion)

userRouter.post("/login", async(req, res)=>{
    try {
        const {email, password}=req.body;
        let found=await User.findOne({email});
        if(!found) return res.status(400).send({msg:"Email ou mot de passe incorrect"});
        // on compare le mot de passe saisi avec le mot de passe haché
        let match=await bcrypt.compare(password, found.password);
        if(!match) return res.status(400).send({msg:"Email ou mot de passe incorrect"});
        res.send({user:{_id:found._id, name:found.name, email:found.email}, token:createToken(found), msg:"Connexion réussie"})
    } catch (error) {
        console.log(error);
        res.status(500).send({msg:"Erreur serveur"})
    }
})

//get current user (utilisateur connecté, grâce au token)

userRouter.get("/current", isAuth, (req, res)=>{
    res.send({user:req.user})
})


module.exports=userRouter;
