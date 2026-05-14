import express from 'express';
import { tutorController } from './tutor.controller';
import { authTutorMiddleware } from '../../middleware/authTutorMiddleware';


const router = express.Router();
router.get('/user', tutorController.getTutorByUserId);
router.get('/', tutorController.getAllTutors);

router.get('/:id', tutorController.getTutorById);
router.patch('/:id',authTutorMiddleware, tutorController.updateTutorById);
router.post('/',authTutorMiddleware, tutorController.createTutor);


export const tutorRouter = router;