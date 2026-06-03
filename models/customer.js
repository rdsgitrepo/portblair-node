
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// create a schema
var CustomerSchema = new Schema({
  name:{type:String},
  mobile:{type:String},
  Address:{type:String},
  status: {type:String,default:'Active'},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Customer = mongoose.model(' Customer', CustomerSchema);
module.exports =  Customer;