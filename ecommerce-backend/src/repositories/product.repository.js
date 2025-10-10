export class ProductRepository {
  constructor(dao){ this.dao = dao; }
  create(d){ return this.dao.create(d); }
  findById(id){ return this.dao.findById(id); }
  findAll(q){ return this.dao.findAll(q); }
  update(id,d){ return this.dao.updateById(id,d); }
  delete(id){ return this.dao.deleteById(id); }
}
