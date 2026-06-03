
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// create a schema
var Purchase_orderSchema = new Schema({
    vendor:{type:String,required:[true,'Vendor Required']},
  total_items:{type:Number,required:[true,'Quantity Required']},
  amount:{type:Number,required:[true,'Amount Required']},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Purchase_order = mongoose.model('Purchase_order', Purchase_orderSchema);
module.exports =  Purchase_order;