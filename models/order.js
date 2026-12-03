const mongoose=require("mongoose");
const schema=mongoose.Schema;

const orderSchema = new schema({
      user:{type:schema.Types.ObjectId, ref:"User"},          // relation avec User
      products:[{type:schema.Types.ObjectId, ref:"Product"}],  // relation avec Product
      total:Number,
      status:{type:String, default:"payée"},
      date:{type:Date, default:Date.now}
});

const Order = mongoose.model('Order', orderSchema);
module.exports=Order;
