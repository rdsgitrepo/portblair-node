// grab the things we need
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// create a schema
var userSchema = new Schema({
  first_name: {type: String, required: [true, 'First Name required!'], max: 100},
  // last_name: {type: String, required: [true, 'Last Name required!'], max: 100},
  mobile: {type: String, required: [true, 'Mobile required!'], max: 15,min:8},
  date_of_birth: String,
  username: { type: String, required: [true, 'Username required!'], unique: [true, 'Username must be unique!'] },
  password: { type: String, required: [true, 'Password required!'] },
  user_type: { type: String, required: [true, 'type required!'],enum: ['Admin','Audit','Bill desk','CEO','Sales Man'],default:'Customer' },
  // location: String,
  gender: { type: String, enum:['Male','Female','Others']},
  address:{type:String},
  // role: String,
  // role: {type:String, required: [true, 'Status required!'],enum: ['Admin', 'Location_admin','crm_user']},
  otp: String,
  token:String,
  created_at: Date,
  updated_at: { type: Date, default: Date.now() }
});
var User = mongoose.model('User', userSchema);
module.exports = User;