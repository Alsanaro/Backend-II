import express from 'express';
import dotenv from 'dotenv';
import passport from 'passport';
import { connectMongo } from './db/mongo.js';
import { initPassport } from './config/passport.js';

import { UserDAO } from './daos/mongodb/user.dao.js';
import { ProductDAO } from './daos/mongodb/product.dao.js';
import { CartDAO } from './daos/mongodb/cart.dao.js';
import { TicketDAO } from './daos/mongodb/ticket.dao.js';
import { PasswordResetDAO } from './daos/mongodb/passwordReset.dao.js';

import { UserRepository } from './repositories/user.repository.js';
import { PasswordResetRepository } from './repositories/passwordReset.repository.js';
import { ProductRepository } from './repositories/product.repository.js';
import { CartRepository } from './repositories/cart.repository.js';
import { TicketRepository } from './repositories/ticket.repository.js';

import { AuthService } from './services/auth.service.js';
import { ProductService } from './services/product.service.js';
import { CartService } from './services/cart.service.js';
import { PurchaseService } from './services/purchase.service.js';
import * as mailer from './services/mailer.service.js';

import { SessionsController } from './controllers/sessions.controller.js';
import { ProductsController } from './controllers/products.controller.js';
import { CartsController } from './controllers/carts.controller.js';

import { sessionsRouter } from './routes/sessions.router.js';
import { productsRouter } from './routes/products.router.js';
import { cartsRouter } from './routes/carts.router.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
app.use(express.json());
app.use(express.urlencoded({ extended:true }));

await connectMongo();

initPassport();
app.use(passport.initialize());

const userRepo = new UserRepository(new UserDAO());
const prRepo   = new PasswordResetRepository(new PasswordResetDAO());
const productRepo = new ProductRepository(new ProductDAO());
const cartRepo    = new CartRepository(new CartDAO());
const ticketRepo  = new TicketRepository(new TicketDAO());

const authService     = new AuthService({ userRepo, passwordResetRepo: prRepo, mailer });
const productService  = new ProductService({ productRepo });
const cartService     = new CartService({ cartRepo });
const purchaseService = new PurchaseService({ cartRepo, productRepo, ticketRepo });

const sessionsCtrl = new SessionsController({ authService });
const productsCtrl = new ProductsController({ productService });
const cartsCtrl    = new CartsController({ cartService, purchaseService });

app.use('/api/sessions', sessionsRouter({ sessionsController: sessionsCtrl }));
app.use('/api/products', productsRouter({ productsController: productsCtrl }));
app.use('/api/carts', cartsRouter({ cartsController: cartsCtrl }));

app.listen(PORT, ()=> console.log(`🚀 Server @ http://localhost:${PORT}`));

app.get('/health', (_,res)=>res.send('ok'));
