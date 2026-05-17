import express from 'express';
import { teachingSessionController } from './teachingsession.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { authTutorMiddleware } from '../../middleware/authTutorMiddleware';






const router = express.Router();
router.get('/',teachingSessionController.getAllTeachingSessions);
router.patch('/:sessionId',authMiddleware,authTutorMiddleware, teachingSessionController.updateTeachingSessionById);
router.post('/',authMiddleware,authTutorMiddleware, teachingSessionController.createTeachingSession);
router.delete('/:sessionId',authMiddleware,authTutorMiddleware, teachingSessionController.deleteTeachingSessionById);


export const teachingSessionRouter = router;