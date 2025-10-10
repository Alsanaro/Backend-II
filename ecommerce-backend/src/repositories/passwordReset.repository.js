export class PasswordResetRepository {
  constructor(dao){ this.dao = dao; }
  create(d){ return this.dao.create(d); }
  findById(id){ return this.dao.findById(id); }
  findValidByUser(uid){ return this.dao.findValidByUser(uid); }
  markUsed(id){ return this.dao.markUsed(id); }
}
