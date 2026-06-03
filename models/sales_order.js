
var mongoose = require('mongoose');
var Schema = mongoose.Schema;
const Customer=require('./customer');
const User=require('./User');
const Type=require('./type')

// create a schema
var Sales_orderSchema = new Schema({
  order_id:{type:String},
  customer:{type:Schema.Types.ObjectId,ref:Customer},
  sell_by:{type:Schema.Types.ObjectId,ref:User},
  type:{type:Schema.Types.ObjectId,ref:Type},
  quantity:{type:Number},
  payment_type:{type:String},
  delivery_Address:{type:String}, 
  discount:{type:Number},
  gross:{type:Number},
  net:{type:Number},
  cash:{type:Number},
  online:{type:Number},
  status:{type:String,required:[true,'Status Requird'],enum: ['Paid', 'Pending','Cancelled'],default:'Pending'},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Sales_order = mongoose.model('Sales_order', Sales_orderSchema);
module.exports =  Sales_order;