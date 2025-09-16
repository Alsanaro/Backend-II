import { Router } from 'express';
import { UserModel } from '../models/User.model.js';
import { createHash } from '../utils/hashing.js';
import { passportJWT, requireRole } from '../middlewares/auth.js';

const router = Router();

router.get('/', passportJWT, requireRole('admin'), async (req, res) => {
  try {
    const users = await UserModel.find().select('-password');
    res.json({ status: 'success', payload: users });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.get('/:id', passportJWT, async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.role !== 'admin' && String(req.user._id) !== id) {
      return res.status(403).json({ status: 'error', error: 'Forbidden' });
    }
    const user = await UserModel.findById(id).select('-password');
    if (!user) return res.status(404).json({ status: 'error', error: 'No encontrado' });
    res.json({ status: 'success', payload: user });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.post('/', passportJWT, requireRole('admin'), async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;
    if (!first_name || !last_name || !email || !age || !password) {
      return res.status(400).json({ status: 'error', error: 'Faltan campos' });
    }
    const exists = await UserModel.findOne({ email });
    if (exists) return res.status(409).json({ status: 'error', error: 'Email ya registrado' });

    const user = await UserModel.create({
      first_name, last_name, email, age,
      password: createHash(password),
      cart: cart || null, role: role || undefined
    });
    res.status(201).json({ status: 'success', payload: user });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.put('/:id', passportJWT, async (req, res) => {
  try {
    const { id } = req.params;
    const body = { ...req.body };

    if (req.user.role !== 'admin' && String(req.user._id) !== id) {
      return res.status(403).json({ status: 'error', error: 'Forbidden' });
    }

    if (body.password) {
      body.password = createHash(body.password);
    } else {
      delete body.password;
    }

    const updated = await UserModel.findByIdAndUpdate(id, body, { new: true }).select('-password');
    if (!updated) return res.status(404).json({ status: 'error', error: 'No encontrado' });
    res.json({ status: 'success', payload: updated });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.delete('/:id', passportJWT, async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.role !== 'admin' && String(req.user._id) !== id) {
      return res.status(403).json({ status: 'error', error: 'Forbidden' });
    }
    const deleted = await UserModel.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ status: 'error', error: 'No encontrado' });
    res.json({ status: 'success', payload: deleted._id });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

export default router;