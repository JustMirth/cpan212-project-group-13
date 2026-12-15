import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";
import EditWorkoutForm from "@/components/EditWorkoutForm";

export default async function EditWorkoutPage({ params }) {
    const { id } = await params;

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.getAll()
        .map(cookie => `${cookie.name}=${cookie.value}`)
        .join("; ");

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
        throw new Error("Unable to connect to the API. Please try again later.");
    }

    if (!authResponse.ok) {
        redirect("/login");
    }

    const authData = await authResponse.json();
    const user = authData.user;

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
        throw new Error("Unable to connect to the API. Please try again later.");
    }

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error("Unable to load this workout. Please try again later.");
    }

    const workout = await response.json();

    const canManage =
        workout.userID?.toString() === user.id ||
        user.role === "admin";

    if (!canManage) {
        redirect(`/workouts/${id}`);
    }

    return (
        <main>
            <h1>Edit Workout</h1>
            <p>Update the details for your workout below.</p>

            <EditWorkoutForm workout={workout} />

            <Link href={`/workouts/${workout._id}`}>
                Back to Workout Details
            </Link>
        </main>
    );
}