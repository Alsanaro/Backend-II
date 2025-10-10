import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { UserModel } from '../daos/mongodb/models/User.model.js';

export const initPassport = ()=>{
  const { JWT_SECRET } = process.env;
  if(!JWT_SECRET) throw new Error('Falta JWT_SECRET');

  const strat = new JwtStrategy(
    { jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), secretOrKey: JWT_SECRET },
    async (payload, done)=>{
      try{
        const user = await UserModel.findById(payload.uid);
        if(!user) return done(null, false);
        return done(null, user);
      }catch(e){ return done(e, false); }
    }
  );
  passport.use('jwt', strat);
  passport.use('current', strat);
};