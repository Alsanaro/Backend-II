export class CartService {
  constructor({ cartRepo }){ this.cartRepo = cartRepo; }
  async get(cartId){ return this.cartRepo.findById(cartId); }
  async create(){ return this.cartRepo.create(); }
  async addProduct(cart, prodId, qty=1){
    const idx = cart.products.findIndex(p=> String(p.product._id || p.product) === String(prodId));
    if(idx === -1) cart.products.push({ product: prodId, quantity: qty });
    else cart.products[idx].quantity += qty;
    return this.cartRepo.updateById(cart._id, { products: cart.products });
  }
}