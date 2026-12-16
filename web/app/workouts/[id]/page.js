import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import DeleteWorkoutButton from "@/components/DeleteWorkoutButton";
import NotificationMessage from "@/components/NotificationMessage";
import AddExerciseForm from "@/components/AddExerciseForm";
import EditExerciseForm from "@/components/EditExerciseForm";

export default async function WorkoutDetailPage({ params }) {
    const { id } = await params;

    const cookieStore = await cookies();
        const cookieHeader = cookieStore.getAll()
        .map(cookie => `${cookie.name}=${cookie.value}`)
        .join("; ");

    let response;

    try {
        response = await fetch(
            `${process.env.API_URL}/api/workouts/${id}`,
            {
                headers: { cookie: cookieHeader },
                cache: "no-store",
            }
        );
    } catch {
        throw new Error("Unable to connect to the API. Please try again later");
    }

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error("Unable to load this workout. Please try again later");
    }

    const workout = await response.json();

    let authResponse;

    try {
        authResponse = await fetch(
            `${process.env.API_URL}/api/auth/me`,
            {
                headers: { cookie: cookieHeader },
                cache: "no-store",
            }
        );
    } catch {
        throw new Error("Unable to verify your account. Please try again later");
    }

    let user = null;

    if (authResponse.ok) {
        const data = await authResponse.json();
        user = data.user;
    }

    const canManage = user && (
    workout.userID?.toString() === user.id ||
    user.role === "admin"
);

    return (
        <main>
            <NotificationMessage />
            <h1>{workout.name}</h1>
            <p>{workout.description}</p>
            <p>Date: {workout.date}</p>
            <p>Status: {workout.status}</p>

            <h2>Exercises</h2>
            {workout.exercises.length === 0 ? (
                <p>No exercises have been added to this workout.</p>
            ) : (
                <ul>
                    {workout.exercises.map((exercise) => (
                        <li key={exercise._id}>
                            <h3>{exercise.exercise?.name}</h3>
                            <p>{exercise.exercise?.description}</p>

                            <h4>Sets</h4>
                            <ul>
                                {exercise.sets.map((set, index) => (
                                    <li key={index}>
                                        Set {index + 1}: {set.reps} reps at {set.weight} weight
                                    </li>
                                ))}
                            </ul>

                            {user && workout.userID?.toString() === user.id && (
                                <EditExerciseForm
                                    workoutID={workout._id}
                                    workoutExercise={exercise}
                                />
                            )}
                            
                        </li>
                    ))}
                </ul>
            )}

            {user && workout.userID?.toString() === user.id && (
                <AddExerciseForm workoutID={workout._id} />
            )}

            
            <h2>Notes</h2>
            <p>{workout.notes || "No notes available"}</p>

            {canManage && (
                <>
                    <Link href={`/workouts/${workout._id}/edit`}>
                        Edit Workout
                    </Link>
                    <DeleteWorkoutButton
                        workoutID={workout._id}
                        workoutName={workout.name}
                    />
                </>
            )}

            <br />
            <Link href="/workouts">Back to Workouts</Link>
        </main>
    );
}