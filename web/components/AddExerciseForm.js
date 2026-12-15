"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddExerciseForm({ workoutID }){

    const router = useRouter();

    const [exercises, setExercises] = useState([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [message, setMessage] = useState("")

    // retrieve exercises; both user and WGER
    useEffect(() => {

        async function loadExercises() {
            try{
                const response = await fetch("/api/exercises")
                const saved = await response.json()

                if (!response.ok) {
                    throw new Error("cant load user exercises")
                }

                setExercises(saved);
                const wgerResponse = await fetch("/api/wger/exercises");
                const wgerData = await wgerResponse.json();

                if (!wgerResponse.ok) {
                    throw new Error("cant load WGER exercises")
                }

                // avoid duplicated exercises
                const newExercises = wgerData.data.filter(

                    (exercise) => !saved.some(
                        (item) => item.wgerID === exercise.wgerID
                    )
                )

                setExercises([...saved, ...newExercises]);



            }
            catch (error) {
                setMessage(error.message)
            }
            finally {
                setLoading(false)
            }
        }

        //call funtion
        loadExercises()
    }, [])


    async function handleSubmit(event) {

        event.preventDefault();
        const form = new FormData(event.currentTarget);

        setSubmitting(true);
        setMessage("");

        const selected = exercises.find (
            (exercise) => exercise.wgerID === Number(form.get("wgerID"))
        )

        const sets = []

        for (let i = 0; i < Number(form.get("sets")); i++){
            
            sets.push({
                reps: Number(form.get("reps")),
                weight: Number(form.get("weight"))
            })
        }

        try{
            // save exercise first ONLY IF not in MongoDB
            if (!selected._id) {

                const response = await fetch("/api/exercises", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        wgerID: selected.wgerID,
                        name: selected.name.slice(0, 100),
                        description: selected.description
                        .replace(/<[^>]*>/g, "")
                        .trim()
                        .slice(0, 500) || "No description"
                    })
                })

                const data = await response.json()

                if (!response.ok) {
                    setMessage(data.error?.message ?? "unable to save exercise")
                    return
                }

                setExercises (
                    exercises.map((exercise) =>

                        exercise.wgerID === data.wgerID ? data : exercise
                    )
                )

                
            }

            // add exercise to workout
            const response = await fetch(
                `/api/workouts/${workoutID}/exercises`,{

                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        wgerID: selected.wgerID,
                        sets

                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                setMessage(data.error?.message ?? "unable to add exercise")
                return
            }

            setMessage("exercise added")
            router.refresh()




        }
        catch (error) {
            setMessage("unable to connect to API")
        }
        finally {
            setSubmitting(false)
        }

    }

    if (loading) {
        return <p>Loading Exercises.. </p>
    }

    return(

        <form onSubmit={handleSubmit}>

            <h2>Add Exercise</h2>

            {message && <p>{message}</p>}

            {/* first div */}
            <div>
                <label htmlFor="wgerID">Exercise</label>
                <select id="wgerID" name="wgerID" required>
                    <option value="">Select exercise</option>

                    {exercises.map((exercise) => (

                        <option
                            key={exercise.wgerID}
                            value={exercise.wgerID}
                        >
                            {exercise.name}
                        </option>
                    ))}
                </select>
                {exercises.length === 0 && <p>No exercise found</p>}
            </div>

            {/* second div */}
            <div>
                <label htmlFor="sets">Sets</label>
                <input id="sets" name="sets" type="number"
                    min="1" max="100" required />
            </div>

            {/* third div */}
            <div>
                <label htmlFor="reps">Reps</label>
                <input id="reps" name="reps" type="number"
                    min="1" required />
            </div>

            {/* 4th div */}

            <div>
                <label htmlFor="weight">Weight</label>
                <input id="weight" name="weight" type="number"
                    min="0" step="any" required />
            </div>

            <button type="submit" disabled={submitting}>
                {submitting ? "adding..." : "Add exercise"}
            </button>



        </form>

        
    )






}
