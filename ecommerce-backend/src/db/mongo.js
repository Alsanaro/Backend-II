import mongoose from 'mongoose';

export async function connectMongo() {
  const { MONGO_URI, MONGO_DB } = process.env;
  if (!MONGO_URI) throw new Error('Falta MONGO_URI en .env');
  await mongoose.connect(MONGO_URI, { dbName: MONGO_DB || 'ecommerce' });
  console.log('✅ MongoDB conectado');
}