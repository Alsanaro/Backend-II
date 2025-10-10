export class UserRepository {
  constructor(dao){ this.dao = dao; }
  create(u){ return this.dao.create(u); }
  getByEmail(e){ return this.dao.findByEmail(e); }
  getById(id){ return this.dao.findById(id); }
  getAll(){ return this.dao.findAll(); }
  update(id,d){ return this.dao.updateById(id,d); }
  delete(id){ return this.dao.deleteById(id); }
}