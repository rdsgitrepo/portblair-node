
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// create a schema
var LogoSchema = new Schema({
  propName:{type:String,required:[true,'propName required!']},
  Details:{type:String,required:[true,'Details required!']},
  distict:{type:String,required:[true,'distict required!']},
  city:{type:String,required:[true,'city required!']},
  State:{type:String,required:[true,'State requried!']},
  pincode:{type:Number,required:[true,'pincode required!']},
  title:{type:String,required:[true,'title required!']},
  logo: {type:String, required: [true, 'Image required!']},
  email:{type:String,required:[true,'Email  requried']},
  website:{type:String,required:[true,'website  requried']},
  Contactno:{type:Number,required:[true,'website  requried']},
  Aleternateno:{type:Number},
  Gstno:{type:String},
  SSAI:{type:String},
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var  Logo = mongoose.model('forumDetails', LogoSchema);
module.exports =  Logo;