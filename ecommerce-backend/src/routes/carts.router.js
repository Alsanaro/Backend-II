import { Router } from 'express';
import { currentAuth } from '../middlewares/auth.js';
import { onlyUserAddsToOwnCart } from '../middlewares/authz.js';

export const cartsRouter = ({ cartsController })=>{
  const router = Router();
  router.post('/:cid/products', currentAuth, onlyUserAddsToOwnCart, cartsController.addToCart);
  router.post('/:cid/purchase', currentAuth, cartsController.purchase);
  return router;
};
