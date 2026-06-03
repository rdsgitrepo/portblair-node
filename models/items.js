
var mongoose = require('mongoose');
var Schema = mongoose.Schema;
const Category= require('./categories')
const Type=require('./type')
// create a schema
var ItemSchema = new Schema({
    category:{
      type:Schema.Types.ObjectId,
      ref:Category
    },
    type:{
      type:Schema.Types.ObjectId,
      ref:Type
    },
    banner:{type:Array},
    slides:{type:Array},
    description:{type:String},
  name:{type:String,required:[true,'Name required!'],max: 100},
  price:{type:Number,required:[true,'Price Required']},
  status: {type:String, required: [true, 'Status required!'],enum: ['Active', 'Inactive'],default:'Active'},
  search:{type:String},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Items = mongoose.model(' Items', ItemSchema);
module.exports =  Items;