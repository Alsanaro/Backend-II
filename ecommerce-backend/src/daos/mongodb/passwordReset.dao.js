import { PasswordResetModel } from './models/PasswordReset.model.js';
export class PasswordResetDAO {
  create(d){ return PasswordResetModel.create(d); }
  findValidByUser(userId){ 
    return PasswordResetModel.findOne({ user:userId, used:false, expiresAt: { $gt: new Date() } });
  }
  findById(id){ return PasswordResetModel.findById(id); }
  markUsed(id){ return PasswordResetModel.findByIdAndUpdate(id, { used:true }, { new:true }); }
}