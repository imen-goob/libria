const jwt=require("jsonwebtoken");
const User=require("../models/user");

// Vérifie que l'utilisateur est connecté (token JWT envoyé dans le header "authorization")
const isAuth=async(req, res, next)=>{
    try {
        const token=req.headers["authorization"];
        if(!token) return res.status(401).send({msg:"Vous devez vous connecter"});
        const decoded=jwt.verify(token, process.env.JWT_SECRET);
        const user=await User.findById(decoded.id).select("-password");
        if(!user) return res.status(401).send({msg:"Utilisateur introuvable"});
        req.user=user;
        next();
    } catch (error) {
        res.status(401).send({msg:"Token invalide, reconnectez-vous"})
    }
}

module.exports=isAuth;
