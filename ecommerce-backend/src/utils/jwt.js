import jwt from 'jsonwebtoken';

export const generateToken = (payload) => {
  const { JWT_SECRET, JWT_EXPIRES = '1d' } = process.env;
  if (!JWT_SECRET) {
    throw new Error('Falta JWT_SECRET en variables de entorno');
  }
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
};

export const verifyToken = (token) => {
  const { JWT_SECRET } = process.env;
  if (!JWT_SECRET) {
    throw new Error('Falta JWT_SECRET en variables de entorno');
  }
  return jwt.verify(token, JWT_SECRET);
};