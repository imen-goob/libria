const mongoose=require("mongoose");
const schema=mongoose.Schema;

// Product = un livre numérique
const productSchema = new schema({
      title:String,
      author:String,
      price:Number,
      category:String,
      description:String,
      preview:String,          // extrait gratuit
      image:String,            // URL de l'image (sinon couverture générée)
      pages:Number,
      publishedYear:Number,
      stock:{type:Number, default:50}
});

const Product = mongoose.model('Product', productSchema);
module.exports=Product;
