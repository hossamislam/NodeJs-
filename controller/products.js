import productsModel from "../models/products.js";





let createProduct = async (req, res) => {
  try {
    let newProduct = await productsModel.create({
      ...req.body,
      photo: req.file ? req.file.filename : null
    });
    res.status(201).json({ data: newProduct });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
let getAllProducts=async(req,res)=>{
    let products=await productsModel.find();
    res.status(200).json({data:products})
    console.log(products)
}
let EditProduct=async(req,res)=>{
    let {id}=req.params;
    let data=req.body
    let updatedProduct=await productsModel.findByIdAndUpdate(id,data,{new:true});
    if(!updatedProduct){
        res.status(401).json({message:"Product not found!"})
    }else{
        res.status(200).json({data:updatedProduct,status:"Updated!"})
        
    }
}
let deleteProduct=async(req,res)=>{
    let {id}=req.params;
    let data=req.body;
    let deletedProduct=await productsModel.findByIdAndDelete(id,data,{new:true})
    if(!deletedProduct){
        res.status(401).json({message:"product not found!"})
    }else{
        res.status(200).json({data:deletedProduct,status:"Deleted!"})
    }
}
export {createProduct,getAllProducts,EditProduct,deleteProduct}