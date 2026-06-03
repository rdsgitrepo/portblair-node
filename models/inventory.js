
var mongoose = require('mongoose');
var Schema = mongoose.Schema;
const Items = require('./items');
const Types=require('./type');
const Categories=require('./categories')
const discount=require('./discount');
// console.log(discount);

// create a schema
var InventorySchema = new Schema({
  category:{type:Schema.Types.ObjectId,ref:Categories},
  type:{type:Schema.Types.ObjectId,ref:Types},
  item:{type:Schema.Types.ObjectId,ref:Items},
  discount:{type:Schema.Types.ObjectId,ref:discount},
  quantity:{type:Number,required:[true,'Quantity Required']},
  status: {type:String, required: [true, 'Status required!'],enum: ['Active', 'InActive'],default:'Active'},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Inventory = mongoose.model('Inventory', InventorySchema);
module.exports =  Inventory;