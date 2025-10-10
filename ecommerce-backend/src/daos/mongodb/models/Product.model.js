import mongoose from 'mongoose';
const collection = 'products';

const productSchema = new mongoose.Schema({
  title: { type:String, required:true },
  description: { type:String, default:'' },
  price: { type:Number, required:true, min:0 },
  stock: { type:Number, required:true, min:0 },
  category: { type:String, default:'general' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref:'users', default:null }
}, { timestamps:true });

export const ProductModel = mongoose.model(collection, productSchema);