"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DeleteWorkoutButton from "@/components/DeleteWorkoutButton";
import WorkoutFilters from "@/components/WorkoutFilters";
import CommunityEmails from "@/components/CommunityEmails";

export default function SharedWorkoutFeed({ user }) {
    const [status, setStatus] = useState("");
    const [sort, setSort] = useState("-createdAt");
    const [page, setPage] = useState(1);
    const [limit] = useState("10");
    const [workouts, setWorkouts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [emailVersion, setEmailVersion] = useState(0);

    useEffect(() => {
        let cancelled = false;

        async function loadWorkouts() {
            setLoading(true);
            setError("");

            const query = new URLSearchParams({
                ...(status && { status }),
                sort,
                page: String(page),
                limit,
            });

            try {
                const response = await fetch(
                    `/api/workouts/community?${query}`,
                    {
                        credentials: "include",
                        cache: "no-store",
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to retrieve shared workouts.");
                }

                const data = await response.json();

                if (!cancelled) {
                    setWorkouts(data.items);
                    setCurrentPage(data.page);
                    setTotalPages(data.pages);
                }
            } catch {
                if (!cancelled) {
                    setError("Unable to load the community feed. Please try again later.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadWorkouts();

        return () => {
            cancelled = true;
        };
    }, [status, sort, page, limit, emailVersion]);

    function applyFilters(filters) {
        setStatus(filters.status);
        setSort(filters.sort);
        setPage(1);
    }

    return (
        <section>
            <h2>Community Workout Feed</h2>
            <p>Discover workouts shared by emails you've selected!</p>

            <CommunityEmails 
                onEmailsChange={() => setEmailVersion((version) => version + 1)}/>

            <WorkoutFilters
                status={status}
                sort={sort}
                limit={limit}
                prefix="feed"
                onApply={applyFilters}
            />

            {loading ? (
                <p>Loading community workouts...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : workouts.length === 0 ? (
                <p>No shared workouts yet.</p>
            ) : (
                <>
                    {workouts.map((workout) => {
                        const isOwner =
                            user &&
                            workout.userID?._id?.toString() === user.id;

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

                        <button
                            type="button"
                            disabled={currentPage <= 1}
                            onClick={() => setPage(currentPage - 1)}
                        >
                            Previous
                        </button>

                        <button
                            type="button"
                            disabled={currentPage >= totalPages}
                            onClick={() => setPage(currentPage + 1)}
                        >
                            Next
                        </button>
                    </nav>
                </>
            )}
        </section>
    );
}