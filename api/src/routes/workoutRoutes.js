import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import {
    getWorkouts,
    getMyWorkouts,
    getCommunityWorkouts,
    getWorkoutByID,
    createWorkout,
    updateWorkout,
    deleteWorkout,
} from "../controllers/workoutController.js";
import {
    getWorkoutExercises,
    getWorkoutExerciseByID,
    addWorkoutExercise,
    updateWorkoutExercise,
    deleteWorkoutExercise,
} from "../controllers/workoutExerciseController.js";

const router = Router();

router.get("/", getWorkouts);
router.get("/mine", requireAuth, getMyWorkouts);
router.get("/community", requireAuth, getCommunityWorkouts);
router.get("/:id", getWorkoutByID);
router.post("/", requireAuth, createWorkout);
router.put("/:id", requireAuth, updateWorkout);
router.delete("/:id", requireAuth, deleteWorkout);

router.get("/:workoutID/exercises", getWorkoutExercises);
router.get("/:workoutID/exercises/:workoutExerciseID", getWorkoutExerciseByID);
router.post("/:workoutID/exercises", requireAuth, addWorkoutExercise);
router.put("/:workoutID/exercises/:workoutExerciseID", requireAuth, updateWorkoutExercise);
router.delete("/:workoutID/exercises/:workoutExerciseID", requireAuth, deleteWorkoutExercise);

export default router;