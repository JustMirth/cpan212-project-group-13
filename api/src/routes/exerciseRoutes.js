import { Router } from "express";
import {
    getExercises,
    getExerciseByID,
    createExercise,
    updateExercise,
    deleteExercise,
} from "../controllers/exerciseController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/", getExercises);
router.get("/:id", getExerciseByID);
router.post("/", requireAuth, createExercise);
router.put("/:id", requireAuth, updateExercise);
router.delete("/:id", requireAuth, deleteExercise);

export default router;