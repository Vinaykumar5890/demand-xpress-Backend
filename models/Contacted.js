const mongoose = require("mongoose");

const contact   = new mongoose.Schema({
    userId :{type:mongoose.Schema.Types.ObjectId,ref:"Usered",required:true},
    name:{type:String,required:true},
    email:{type:String,required:true},
    mobile:{type:String,required:true},
    address:{type:String,required:true},
    createdAt: {type: Date,default: Date.now}

})
module.exports = mongoose.model("contacted",contact)