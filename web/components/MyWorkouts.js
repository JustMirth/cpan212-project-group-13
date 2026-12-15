import Link from "next/link";
import DeleteWorkoutButton from "@/components/DeleteWorkoutButton";
import WorkoutFilters from "@/components/WorkoutFilters";
import { cookies } from "next/headers";

export default async function MyWorkouts({ searchParams, user }) {
    const params = await searchParams;

    const status = params.status ?? "";
    const sort = params.sort ?? "date";
    const page = params.page ?? "1";
    const limit = params.limit ?? "10";

    let workouts;
    let currentPage;
    let totalPages;

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    const query = new URLSearchParams({
        ...(status && { status }),
        sort,
        page,
        limit,
    });

    try {
        const response = await fetch(
            `${process.env.API_URL}/api/workouts/mine?${query}`,
            {
                headers: { cookie: cookieHeader },
                cache: "no-store",
            }
        );

        if (!response.ok) {
            throw new Error("Failed to retrieve your workouts.");
        }

        const data = await response.json();

        workouts = data.items;
        currentPage = data.page;
        totalPages = data.pages;
    } catch {
        throw new Error("Unable to load your workouts. Please try again later.");
    }

    return (
        <section>
            <h2>My Workouts</h2>

            <Link href="/workouts/new">Create New Workout</Link>

            <WorkoutFilters
                status={status}
                sort={sort}
                limit={limit}
            />

            {workouts.length === 0 ? (
                <p>No workouts yet. Create your first workout!</p>
            ) : (
                <>
                    {workouts.map((workout) => {
                        const canManage =
                            user &&
                            (
                                workout.userID?._id?.toString() === user.id ||
                                user.role === "admin"
                            );

                        return (
                            <article key={workout._id}>
                                <h3>{workout.name}</h3>
                                <p>Created by: {workout.userID?.email ?? "Unknown"}</p>
                                <p>{workout.description}</p>
                                <p>Date: {workout.date}</p>
                                <p>Status: {workout.status}</p>

                                <Link href={`/workouts/${workout._id}`}>
                                    View Workout
                                </Link>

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
                            </article>
                        );
                    })}

                    <nav aria-label="My workout pagination">
                        <p>Page {currentPage} of {totalPages}</p>

                        {currentPage > 1 && (
                            <Link
                                href={`/workouts?${new URLSearchParams({
                                   ...(status && { status }),
                                    sort,
                                    page: String(currentPage - 1),
                                    limit,
                                    ...(params.feedStatus && { feedStatus: params.feedStatus }),
                                    ...(params.feedSort && { feedSort: params.feedSort }),
                                    ...(params.feedPage && { feedPage: params.feedPage }),
                                    ...(params.feedLimit && { feedLimit: params.feedLimit }),
                                })}`}
                            >
                                Previous
                            </Link>
                        )}

                        {" "}

                        {currentPage < totalPages && (
                            <Link
                                href={`/workouts?${new URLSearchParams({
                                    ...(status && { status }),
                                    sort,
                                    page: String(currentPage - 1),
                                    limit,
                                    ...(params.feedStatus && { feedStatus: params.feedStatus }),
                                    ...(params.feedSort && { feedSort: params.feedSort }),
                                    ...(params.feedPage && { feedPage: params.feedPage }),
                                    ...(params.feedLimit && { feedLimit: params.feedLimit }),
                                })}`}
                            >
                                Next
                            </Link>
                        )}
                    </nav>
                </>
            )}
        </section>
    );
}
