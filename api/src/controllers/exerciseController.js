import Exercise from "../models/exerciseModel.js";
import { validateExercise } from "../validators/exericseValidators.js";

function sendValidationErrors(res, errors) {
    return res.status(400).json({
        error: {
            message: "Validation failed",
            details: errors,
        },
    });
}

function canManageExercise(exercise, req) {
    const isOwner = exercise.userID?.toString() === req.session.userId;
    const isAdmin = req.user.role === "admin";

    return isOwner || isAdmin;
}

export async function getExercises(req, res) {
    const exercises = await Exercise.find();

    res.status(200).json(exercises);
}

export async function getExerciseByID(req, res) {
    const exercise = await Exercise.findById(req.params.id);

    if (!exercise) {
        return res.status(404).json({
            error: {
                message: "Exercise not found",
                details: null
            },
        });
    }

    res.status(200).json(exercise);
}

export async function createExercise(req, res) {
    const errors = validateExercise(req.body);

    if (errors.length > 0) {
        return sendValidationErrors(res, errors);
    }

    const exercise = await Exercise.create({
        ...req.body,
        userID: req.session.userId,
    });

    res.status(201).json(exercise);
}

export async function updateExercise(req, res) {
    const exercise = await Exercise.findById(req.params.id);

    if (!exercise) {
        return res.status(404).json({
            error: {
                message: "Exercise not found",
                details: null
            },
        });
    }

    if (!canManageExercise(exercise, req)) {
        return res.status(403).json({
            error: {
                message: "You are not authorized to update this exercise",
                details: null
            },
        });
    }

    const errors = validateExercise(req.body, true);

    if (errors.length > 0) {
        return sendValidationErrors(res, errors);
    }

    const updatedExercise = await Exercise.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            returnDocument: 'after',
            runValidators: true
        }
    );

    res.status(200).json(updatedExercise);
}

export async function deleteExercise(req, res) {
    const exercise = await Exercise.findById(req.params.id);

    if (!exercise) {
        return res.status(404).json({
            error: {
                message: "Exercise not found",
                details: null
            },
        });
    }

    if (!canManageExercise(exercise, req)) {
        return res.status(403).json({
            error: {
                message: "You are not authorized to delete this exercise",
                details: null
            },
        });
    }

    await exercise.deleteOne();

    res.status(204).send();
}