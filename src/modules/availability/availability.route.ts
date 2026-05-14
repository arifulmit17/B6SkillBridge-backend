import { Router } from "express"
import { createAvailabilitySlot, deleteAvailabilitySlotById, getAllAvailabilitySlots, getAvailabilitySlotsByTutorId, updateAvailabilitySlotById } from "./availability.controller"
import { authTutorMiddleware } from "../../middleware/authTutorMiddleware"


const router = Router()

router.post("/",authTutorMiddleware, createAvailabilitySlot)
router.get("/", getAllAvailabilitySlots)
router.get("/tutor/:tutorId",authTutorMiddleware, getAvailabilitySlotsByTutorId)
router.patch("/:slotId",authTutorMiddleware, updateAvailabilitySlotById)
router.delete("/:slotId",authTutorMiddleware, deleteAvailabilitySlotById)

export const availabilitySlot =router
