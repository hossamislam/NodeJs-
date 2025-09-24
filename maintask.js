import userRouter from './routes/user.js'
import productRouter from './routes/product.js'
import orderRouter from './routes/order.js'
import cartRouter from './routes/cart.js'
import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv'

dotenv.config()
const app = express()
const port = 3000

app.use(express.json()); 
app.use('/user',userRouter);
app.use('/product',productRouter)
app.use("/order",orderRouter)
app.use("/cart",cartRouter)



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
mongoose.connect('mongodb://127.0.0.1:27017/Task4')
  .then(() => console.log('Connected!')).catch(()=>{
    console.log("Not Connected!");
    
  })
  

