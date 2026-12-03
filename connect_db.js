const mongoose=require("mongoose");

const db_connect=async()=>{
try {
    // le lien de la base est dans le fichier .env (pas écrit dans le code)
    let result=await mongoose.connect(process.env.MONGO_URI);
    console.log("database is connected")
} catch (error) {
    console.log(error)
}
}


module.exports=db_connect
