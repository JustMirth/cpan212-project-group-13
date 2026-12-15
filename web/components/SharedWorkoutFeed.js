import Link from "next/link";
import DeleteWorkoutButton from "@/components/DeleteWorkoutButton";
import WorkoutFilters from "@/components/WorkoutFilters";
import { cookies } from "next/headers";
import CommunityEmails from "@/components/CommunityEmails";

export default async function SharedWorkoutFeed({ searchParams, user }) {
    const params = await searchParams;
    const status = params.feedStatus ?? "";
    const sort = params.feedSort ?? "-createdAt";
    const page = params.feedPage ?? "1";
    const limit = params.feedLimit ?? "10";

    let workouts;
    let currentPage;
    let totalPages;

    const query = new URLSearchParams({
        ...(status && { status }),
        sort,
        page,
        limit,
    });

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    try {
        const response = await fetch(
            `${process.env.API_URL}/api/workouts/community?${query}`,
            { cache: "no-store", headers: { cookie: cookieHeader } }
        );

        if (!response.ok) {
            throw new Error("Failed to retrieve shared workouts.");
        }

        const data = await response.json();

        workouts = data.items;
        currentPage = data.page;
        totalPages = data.pages;
    } catch(error) {
        console.error("Community feed error:", error);
        throw new Error("Unable to load the community feed. Please try again later.");
    }

    return (
        <section>
            <h2>Community Workout Feed</h2>
            <p>Discover workouts shared by emails you've selected!</p>

            <CommunityEmails />
            
            <WorkoutFilters
                status={status}
                sort={sort}
                limit={limit}
                prefix="feed"
            />

            {workouts.length === 0 ? (
                <p>No shared workouts yet.</p>
            ) : (
                <>
                    {workouts.map((workout) => {
                        const isOwner =
                            user &&
                            workout.userID?.toString() === user.id;

                        const canManage =
                            isOwner || user?.role === "admin";

                        return (
                            <article key={workout._id}>
                                <h3>{workout.name}</h3>
                                <p>Created by: {workout.userID?.email ?? "Unknown"}</p>
                                <p>{workout.description}</p>
                                <p>Date: {workout.date}</p>
                                <p>Status: {workout.status}</p>

                                {isOwner && <p>Your workout</p>}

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

                    <nav aria-label="Community feed pagination">
                        <p>Page {currentPage} of {totalPages}</p>

                        {currentPage > 1 && (
                            <Link
                                href={`/workouts?${new URLSearchParams({
                                    ...(params.status && { status: params.status }),
                                    ...(params.sort && { sort: params.sort }),
                                    ...(params.page && { page: params.page }),
                                    ...(params.limit && { limit: params.limit }),
                                    ...(status && { feedStatus: status }),
                                    feedSort: sort,
                                    feedPage: String(currentPage - 1),
                                    feedLimit: limit,
                                })}`}
                            >
                                Previous
                            </Link>
                        )}

                        {" "}

                        {currentPage < totalPages && (
                            <Link
                                href={`/workouts?${new URLSearchParams({
                                    ...(params.status && { status: params.status }),
                                    ...(params.sort && { sort: params.sort }),
                                    ...(params.page && { page: params.page }),
                                    ...(params.limit && { limit: params.limit }),
                                    ...(status && { feedStatus: status }),
                                    feedSort: sort,
                                    feedPage: String(currentPage + 1),
                                    feedLimit: limit,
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