import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { UserModel } from '../models/User.model.js';

export const initPassport = () => {
  const { JWT_SECRET } = process.env;
  if (!JWT_SECRET) throw new Error('Falta JWT_SECRET');

  passport.use('jwt', new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: JWT_SECRET
    },
    async (jwtPayload, done) => {
      try {
        const user = await UserModel.findById(jwtPayload.uid);
        if (!user) return done(null, false, { message: 'Usuario no encontrado' });
        return done(null, user);
      } catch (err) {
        return done(err, false);
      }
    }
  ));
};