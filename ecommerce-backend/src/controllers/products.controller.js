export class ProductsController {
  constructor({ productService }) {
    this.productService = productService;
  }

  create = async (req, res) => {
    try {
      const p = await this.productService.create(req.body);
      res.status(201).json({ status: 'success', payload: p });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };

  list = async (req, res) => {
    const items = await this.productService.getAll();
    res.json({ status: 'success', payload: items });
  };

  update = async (req, res) => {
    try {
      const u = await this.productService.update(req.params.pid, req.body);
      res.json({ status: 'success', payload: u });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };

  remove = async (req, res) => {
    try {
      await this.productService.delete(req.params.pid);
      res.json({ status: 'success' });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };
}
