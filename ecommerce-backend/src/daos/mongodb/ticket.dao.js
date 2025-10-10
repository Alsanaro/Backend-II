import { TicketModel } from './models/Ticket.model.js';
export class TicketDAO {
  create(d){ return TicketModel.create(d); }
  findByCode(code){ return TicketModel.findOne({ code }); }
}