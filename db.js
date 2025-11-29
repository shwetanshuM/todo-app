const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const ObjectId=mongoose.Types.ObjectId;



const userSchema=new Schema({
  email:{type:String,unique:true},
  password:String
})


const todoSchema=new Schema({
  userId:ObjectId,
  title:String,
  description:String,
  complete:{type:Boolean,default:false},
  createdAt:{type:Date,default:Date.now}
})



const userModel=mongoose.model("user",userSchema);
const todoModel=mongoose.model("todo",todoSchema);


module.exports={
  userModel,
  todoModel
}