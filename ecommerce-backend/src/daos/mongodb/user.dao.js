import { UserModel } from './models/User.model.js';

export class UserDAO {
  create(data) { return UserModel.create(data); }
  findByEmail(email) { return UserModel.findOne({ email }); }
  findById(id) { return UserModel.findById(id); }
  findAll() { return UserModel.find().select('-password'); }
  updateById(id, data){ return UserModel.findByIdAndUpdate(id, data, { new:true }); }
  deleteById(id){ return UserModel.findByIdAndDelete(id); }
}