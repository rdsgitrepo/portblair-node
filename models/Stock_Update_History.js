
var mongoose = require('mongoose');
var Schema = mongoose.Schema;
const Items       = require('./items');

// create a schema
var Stock_Update_HistorySchema = new Schema({
  item:{type:Schema.Types.ObjectId,ref:Items},
  inventory:{type:Schema.Types.ObjectId,ref:'Inventory'},
  quantity:{type:Number,required:[true,'Quantity Required']},
  image:{type:Array},
  comment:{type:String},
  auditType:{type:String},
  status: {type:String, required: [true, 'Status required!'],enum: ['Active', 'InActive','Sold','Added','Deducted'],default:'Active'},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() } ,
  audit:{type:Boolean,default:false}      
});
var  Stock_Update_History = mongoose.model(' Stock_Update_History', Stock_Update_HistorySchema);
module.exports =  Stock_Update_History;