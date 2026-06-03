
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// create a schema
var TypeSchema = new Schema({
  /*   category:{type:Schema.Types.ObjectId,ref:'Categories'}, */
  name:{type:String,required:[true,'Name required!'],max: 100},
  status: {type:String, required: [true, 'Status required!'],enum: ['Active', 'InActive'],default:'Active'},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Type = mongoose.model(' Type', TypeSchema);
module.exports =  Type;