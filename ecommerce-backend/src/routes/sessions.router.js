import { Router } from 'express';
import passport from 'passport';

export const sessionsRouter = ({ sessionsController }) => {
  const router = Router();

  router.post('/register', sessionsController.register);
  router.post('/login', sessionsController.login);
  router.get('/current', passport.authenticate('current', { session: false }), sessionsController.current);

  router.post('/recover', sessionsController.requestReset);

  router.post('/reset', sessionsController.resetPassword);

  return router;
};
