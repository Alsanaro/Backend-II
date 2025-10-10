import { Router } from 'express';
import { currentAuth } from '../middlewares/auth.js';
import { requireRoles } from '../middlewares/authz.js';

export const productsRouter = ({ productsController })=>{
  const router = Router();
  router.get('/', productsController.list);
  router.post('/', currentAuth, requireRoles('admin'), productsController.create);
  router.put('/:pid', currentAuth, requireRoles('admin'), productsController.update);
  router.delete('/:pid', currentAuth, requireRoles('admin'), productsController.remove);
  return router;
};
