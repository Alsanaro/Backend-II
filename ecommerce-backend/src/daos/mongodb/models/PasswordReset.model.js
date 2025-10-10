import mongoose from 'mongoose';
const collection = 'password_resets';

const prSchema = new mongoose.Schema({
  user:      { type: mongoose.Schema.Types.ObjectId, ref:'users', required:true },
  tokenHash: { type:String, required:true }, // guardamos hash del token
  expiresAt: { type:Date, required:true },
  used:      { type:Boolean, default:false }
}, { timestamps:true });

export const PasswordResetModel = mongoose.model(collection, prSchema);