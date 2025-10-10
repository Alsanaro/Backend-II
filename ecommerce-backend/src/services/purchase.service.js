import { v4 as uuidv4 } from 'uuid';

export class PurchaseService {
  constructor({ cartRepo, productRepo, ticketRepo }){
    this.cartRepo = cartRepo;
    this.productRepo = productRepo;
    this.ticketRepo = ticketRepo;
  }

  async purchase(cartId, purchaserEmail){
    const cart = await this.cartRepo.findById(cartId);
    if(!cart) return { ok:false, reason:'cart_not_found' };

    const failures = [];
    const purchased = [];
    let amount = 0;

    for (const item of cart.products) {
      const pid = item.product._id || item.product;
      const p = await this.productRepo.findById(pid);
      if (!p || p.stock < item.quantity) {
        failures.push({ product: pid, requested: item.quantity, available: p?.stock ?? 0 });
      } else {
        purchased.push({ product: p, quantity: item.quantity });
        amount += p.price * item.quantity;
      }
    }

    for (const it of purchased) {
      await this.productRepo.update(it.product._id, { stock: it.product.stock - it.quantity });
    }

    let ticket = null;
    if (amount > 0) {
      ticket = await this.ticketRepo.create({
        code: uuidv4(),
        amount,
        purchaser: purchaserEmail,
      });
    }

    const remaining = failures.map(f => ({ product: f.product, quantity: f.requested }));
    await this.cartRepo.updateById(cart._id, { products: remaining });

    return { ok:true, ticket, failures };
  }
}