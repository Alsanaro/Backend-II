import mongoose from 'mongoose';

const collection = 'users';

const userSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true, trim: true },
    last_name:  { type: String, required: true, trim: true },
    email:      { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    age:        { type: Number, required: true, min: 0 },
    password:   { type: String, required: true },
    cart:       { type: mongoose.Schema.Types.ObjectId, ref: 'carts', default: null },
    role:       { type: String, enum: ['user','admin','premium'], default: 'user' }
  },
  { timestamps: true }
);

userSchema.set('toJSON', {
  transform: function (doc, ret) {
    delete ret.password;
    return ret;
  }
});

export const UserModel = mongoose.model(collection, userSchema);