import express from 'express';
import { reviewController, updateReviewById } from './review.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { authTutorMiddleware } from '../../middleware/authTutorMiddleware';




const router = express.Router();
router.get('/',reviewController.getAllReviews);
router.get('/tutor',reviewController.getReviewsByTutorId);
router.post('/',authMiddleware,authTutorMiddleware, reviewController.createReview);
router.patch('/:reviewId',authMiddleware ,authTutorMiddleware,  reviewController.updateReviewById);
router.delete('/:reviewId',authMiddleware,authTutorMiddleware,  reviewController.deleteReviewById);

export const reviewRouter = router;