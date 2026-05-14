import express from 'express';
import { teachingSessionController } from './teachingsession.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { authTutorMiddleware } from '../../middleware/authTutorMiddleware';
import { adminMiddleware } from '../../middleware/adminMiddleware';





const router = express.Router();
router.get('/',teachingSessionController.getAllTeachingSessions);
router.patch('/:sessionId',authMiddleware,authTutorMiddleware,adminMiddleware, teachingSessionController.updateTeachingSessionById);
router.post('/',authMiddleware,authTutorMiddleware, teachingSessionController.createTeachingSession);
router.delete('/:sessionId',authMiddleware,authTutorMiddleware, adminMiddleware, teachingSessionController.deleteTeachingSessionById);


export const teachingSessionRouter = router;