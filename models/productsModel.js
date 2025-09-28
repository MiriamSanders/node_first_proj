const mongoose=require('mongoose');

let productsSchema=new mongoose.Schema({
cat:String,
name:String,
price:Number,
image:String
});
exports.Product=mongoose.model('Products',productsSchema);