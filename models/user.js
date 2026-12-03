const mongoose=require("mongoose");
const schema=mongoose.Schema;

const userSchema = new schema({
     name:String,
     email:{type:String, required:true, unique:true},
     password:{type:String, required:true}   // mot de passe haché avec bcrypt
});

const User = mongoose.model('User', userSchema);
module.exports=User;
