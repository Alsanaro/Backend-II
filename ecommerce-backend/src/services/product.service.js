export class ProductService {
  constructor({ productRepo }){ this.productRepo = productRepo; }
  create(p){ return this.productRepo.create(p); }
  getAll(q){ return this.productRepo.findAll(q); }
  getById(id){ return this.productRepo.findById(id); }
  update(id,d){ return this.productRepo.update(id,d); }
  delete(id){ return this.productRepo.delete(id); }
}