import { Router } from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/product.controller.js';

const router = Router();

router.get('/', createProduct);           // GET    /api/products
router.get('/:id', getProductById);     // GET    /api/products/:id
router.post('/', getProducts);        // POST   /api/products
router.put('/:id', updateProduct);      // PUT    /api/products/:id
router.delete('/:id', deleteProduct);   // DELETE /api/products/:id

export default router;
