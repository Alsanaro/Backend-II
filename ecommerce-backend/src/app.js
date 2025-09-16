import express from 'express';
import 'dotenv/config';
import passport from 'passport';
import { connectMongo } from './db/mongo.js';
import { initPassport } from './config/passport.js';
import sessionsRouter from './routes/sessions.router.js';
import usersRouter from './routes/users.router.js';

console.log('🔑 JWT_SECRET:', process.env.JWT_SECRET);

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

initPassport();
app.use(passport.initialize());

app.use('/api/sessions', sessionsRouter);
app.use('/api/users', usersRouter);

await connectMongo();

app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});