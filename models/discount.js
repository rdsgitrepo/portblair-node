var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var Category=require('./categories');
var Type=require('./type');
var Item=require('./items');
var DiscountSchema = new Schema({
    category:{
      type:Schema.Types.ObjectId,
      ref:Category
    },
    type:{
      type:Schema.Types.ObjectId,
      ref:Type
    },
    item:{
        type:Schema.Types.ObjectId,
        ref:Item
    },
    status:{type:String,  required: [true, 'Status required!'],enum: ['Active', 'Inactive'],default:'Active'},
  disc_type:{type:String},
  disc_value:{type:Number}, 
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  discount = mongoose.model(' discount', DiscountSchema);
module.exports =  discount