import passport from 'passport';

export const passportJWT = passport.authenticate('jwt', { session: false });

export const requireRole = (...roles) => {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role || !roles.includes(role)) {
      return res.status(403).json({ status: 'error', error: 'Forbidden: rol insuficiente' });
    }
    next();
  };
};