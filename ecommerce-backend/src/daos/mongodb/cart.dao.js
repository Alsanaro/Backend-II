import { CartModel } from './models/Cart.model.js';
export class CartDAO {
  create(){ return CartModel.create({ products:[] }); }
  findById(id){ return CartModel.findById(id).populate('products.product'); }
  updateById(id,d){ return CartModel.findByIdAndUpdate(id,d,{new:true}); }
}