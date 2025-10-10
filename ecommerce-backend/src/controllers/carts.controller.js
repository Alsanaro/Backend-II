export class CartsController {
  constructor({ cartService, purchaseService }) {
    this.cartService = cartService;
    this.purchaseService = purchaseService;
  }

  addToCart = async (req, res) => {
    try {
      const { cid } = req.params;
      const { productId, quantity = 1 } = req.body;
      const cart = await this.cartService.get(cid);
      if (!cart) return res.status(404).json({ status: 'error', error: 'cart_not_found' });

      const updated = await this.cartService.addProduct(cart, productId, Number(quantity));
      res.json({ status: 'success', payload: updated });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };

  purchase = async (req, res) => {
    try {
      const { cid } = req.params;
      const purchaserEmail = req.user.email;
      const result = await this.purchaseService.purchase(cid, purchaserEmail);
      res.json({ status: 'success', ...result });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };
}
