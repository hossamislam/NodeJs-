import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
name:{
    type:String,
    required:[true,"Product name is required!"]
},
description:{
    type:String,
    required:[true,"description is required!"]
},
photo:{
    type:String,
    required:false,

},
 price: { type: Number, required: true },
seller:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
}
})

const productsModel=mongoose.model("product",productSchema )

export default productsModel;