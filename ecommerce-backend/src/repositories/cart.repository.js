export class CartRepository {
  constructor(dao){ this.dao = dao; }
  create(){ return this.dao.create(); }
  findById(id){ return this.dao.findById(id); }
  updateById(id,d){ return this.dao.updateById(id,d); }
}
