import passport from 'passport';
export const currentAuth = passport.authenticate('current', { session:false });