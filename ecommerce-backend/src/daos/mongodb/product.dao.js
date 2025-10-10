import { ProductModel } from './models/Product.model.js';
export class ProductDAO {
  create(d){ return ProductModel.create(d); }
  findById(id){ return ProductModel.findById(id); }
  findAll(q={}){ return ProductModel.find(q); }
  updateById(id,d){ return ProductModel.findByIdAndUpdate(id,d,{new:true}); }
  deleteById(id){ return ProductModel.findByIdAndDelete(id); }
}