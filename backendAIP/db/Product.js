const mongoose = require('mongoose');
const productsSchema= new mongoose.Schema({
    name: String,
    price: String,
    category: String,
    userId: String,
    company: String,
    
});
//ye model hai
module.exports= mongoose.model('products', productsSchema);