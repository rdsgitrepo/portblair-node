
var mongoose = require('mongoose');
var Schema = mongoose.Schema;
const Items=require('./items')
const Customer=require('./customer')
const Type=require('./type')
// create a schema
var Sales_detailsSchema = new Schema({
    sales_order:{type:Schema.Types.ObjectId,ref:'Sales_order'},
    customer:{type:Schema.Types.ObjectId,ref:Customer},
    item:{type:Schema.Types.ObjectId,ref:Items},
    type:{type:Schema.Types.ObjectId,ref:Type},
  quantity:{type:Number,required:[true,'Quantity Required']},
  price:{type:Number,required:[true,'Amount Required']},
  discount:{type:Number,required:[true,'discount required']},
  gross:{type:Number,required:[true,'amount required']},
  net:{type:Number,required:[true,'total required']},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Sales_details = mongoose.model(' Sales_details', Sales_detailsSchema);
module.exports =  Sales_details;