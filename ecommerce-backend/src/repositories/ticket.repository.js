export class TicketRepository {
  constructor(dao){ this.dao = dao; }
  create(d){ return this.dao.create(d); }
  findByCode(code){ return this.dao.findByCode(code); }
}
