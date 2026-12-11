import { Router } from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/product.controller.js';

const router = Router();

router.post('/', createProduct);           // GET    /api/products
router.get('/:id', getProductById);     // GET    /api/products/:id
router.get('/', getProducts);        // POST   /api/products
router.patch('/:id', updateProduct);      // PUT    /api/products/:id
router.delete('/:id', deleteProduct);   // DELETE /api/products/:id

export default router;
