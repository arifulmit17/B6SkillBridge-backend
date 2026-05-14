import express from 'express';
import { categoryController } from './category.controller';
import { adminMiddleware } from '../../middleware/adminMiddleware';


const router = express.Router();
router.get('/', categoryController.getAllCategories);
router.get('/:categoryId', categoryController.getCategoryById);
router.post('/',adminMiddleware, categoryController.createCategory);
router.patch('/:categoryId',adminMiddleware, categoryController.updateCategoryById);
router.delete('/:categoryId',adminMiddleware, categoryController.deleteCategoryById);


export const categoryRouter = router;