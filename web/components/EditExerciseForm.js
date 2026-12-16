"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditExerciseForm({ workoutID, workoutExercise }){

    const router = useRouter();

    const [totalSets, setTotalSets] = useState(workoutExercise.sets.length)
    const [submitting, setSubmitting] = useState(false)
    const [message, setMessage] = useState("")

    const exerciseURL = `/api/workouts/${workoutID}/exercises/${workoutExercise._id}`

    async function handleSubmit(event) {

        event.preventDefault();
        const form = new FormData(event.currentTarget);

        setSubmitting(true);
        setMessage("");

        // retrieve updated sets
        const updatedReps = form.getAll("reps")
        const updatedWeights = form.getAll("weight")

        const sets = []

        for (let i = 0; i < updatedReps.length; i++){

            sets.push({
                reps: Number(updatedReps[i]),
                weight: Number(updatedWeights[i])
            })
        }

        try {
            const response = await fetch(exerciseURL, {

                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sets
                })
            })

            const data = await response.json()

            if (!response.ok) {
                setMessage(data.error?.message ?? "unable to update exercise")
                return
            }

            setMessage("exercise updated")
            router.refresh()


        }
        catch (error) {
            setMessage("unable to connect to API")
        }
        finally {
            setSubmitting(false)
        }


    }

    // remove exercise from workout
    async function handleDelete() {

        if (!window.confirm("Remove exercise from workout?")) {
            return
        }

        setSubmitting(true)
        setMessage("")

        try {
            const response = await fetch(exerciseURL, {
                method: "DELETE"
            })

            if (!response.ok) {
                const data = await response.json()
                setMessage(data.error?.message ?? "unable to remove exercise")
                return
            }

            router.refresh()


        }
        catch (error) {
            setMessage("unable to connect to API")
        }
        finally {
            setSubmitting(false)
        }
    }

    return (

        <form onSubmit={handleSubmit}>

            <h2>Edit Exercise</h2>

            {message && <p>{message}</p>}

            {/* display each set */}
            {Array.from({ length: totalSets }, (_, index) => (

                <div key={index}>
                    <h4>Set {index + 1}</h4>

                    <label>
                        Reps
                        <input name="reps" type="number"
                            min="1"
                            defaultValue={workoutExercise.sets[index]?.reps ?? ""}
                            required />
                    </label>

                    <label>
                        Weight
                        <input name="weight" type="number"
                            min="0" step="any"
                            defaultValue={workoutExercise.sets[index]?.weight ?? ""}
                            required />
                    </label>


                </div>

            ))}

            <button type="button"
                disabled={submitting || totalSets >= 100}
                onClick={() => setTotalSets(totalSets + 1)}>
                add set
            </button>

            <button type="button"
                disabled={submitting || totalSets <= 1}
                onClick={() => setTotalSets(totalSets - 1)}>
                Remove last set
            </button>

            <button type="submit" disabled={submitting}>
                {submitting ? "saving..." : "Save changes"}
            </button>

            <button type="button" disabled={submitting}
                onClick={handleDelete}>
                Remove exercise
            </button>
        </form>
    )
}