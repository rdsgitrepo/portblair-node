
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// create a schema
var Purchase_detailsSchema = new Schema({
    purchase_order:{type:Schema.Types.ObjectId,ref:'Purchase_order'},
    item:{type:Schema.Types.ObjectId,ref:'Items'},
  quantity:{type:Number,required:[true,'Quantity Required']},
  price:{type:Number,required:[true,'Amount Required']},
  // discount:{type:Number,required:[true,'discount required']},
  // disc_type:{type:String,required:[true,'discount type Required']},
  // amount:{type:Number,required:[true,'amount required']},
  total:{type:Number,required:[true,'total required']},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Purchase_details = mongoose.model(' Purchase_details', Purchase_detailsSchema);
module.exports =  Purchase_details;