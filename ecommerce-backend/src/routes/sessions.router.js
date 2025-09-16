import { Router } from 'express';
import { UserModel } from '../models/User.model.js';
import { createHash, isValidPassword } from '../utils/hashing.js';
import { generateToken } from '../utils/jwt.js';
import { passportJWT } from '../middlewares/auth.js';

const router = Router();

router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;

    if (!first_name || !last_name || !email || !age || !password) {
      return res.status(400).json({ status: 'error', error: 'Faltan campos obligatorios' });
    }

    const exists = await UserModel.findOne({ email });
    if (exists) return res.status(409).json({ status: 'error', error: 'Email ya registrado' });

    const user = await UserModel.create({
      first_name,
      last_name,
      email,
      age,
      password: createHash(password),
      cart: cart || null,
      role: role || undefined
    });

    return res.status(201).json({ status: 'success', payload: user });
  } catch (err) {
    return res.status(500).json({ status: 'error', error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password: plain } = req.body;
    if (!email || !plain) {
      return res.status(400).json({ status: 'error', error: 'Email y password requeridos' });
    }

    const user = await UserModel.findOne({ email });
    if (!user) return res.status(401).json({ status: 'error', error: 'Credenciales inválidas' });

    const ok = isValidPassword(plain, user.password);
    if (!ok) return res.status(401).json({ status: 'error', error: 'Credenciales inválidas' });

    const token = generateToken({
      uid: user._id,
      role: user.role,
      email: user.email
    });

    return res.json({
      status: 'success',
      token,
      payload: {
        _id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    return res.status(500).json({ status: 'error', error: err.message });
  }
});

router.get('/current', passportJWT, (req, res) => {
  return res.json({
    status: 'success',
    user: {
      _id: req.user._id,
      first_name: req.user.first_name,
      last_name: req.user.last_name,
      email: req.user.email,
      age: req.user.age,
      role: req.user.role,
      cart: req.user.cart
    }
  });
});

export default router;