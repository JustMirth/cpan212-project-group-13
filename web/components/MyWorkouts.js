"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DeleteWorkoutButton from "@/components/DeleteWorkoutButton";
import WorkoutFilters from "@/components/WorkoutFilters";

export default function MyWorkouts({ user }) {
    const [status, setStatus] = useState("");
    const [sort, setSort] = useState("date");
    const [page, setPage] = useState(1);
    const [limit] = useState("10");
    const [workouts, setWorkouts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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
                    `/api/workouts/mine?${query}`,
                    {
                        credentials: "include",
                        cache: "no-store",
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to retrieve your workouts.");
                }

                const data = await response.json();

                if (!cancelled) {
                    setWorkouts(data.items);
                    setCurrentPage(data.page);
                    setTotalPages(data.pages);
                }
            } catch {
                if (!cancelled) {
                    setError("Unable to load your workouts. Please try again later.");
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
    }, [status, sort, page, limit]);

    function applyFilters(filters) {
        setStatus(filters.status);
        setSort(filters.sort);
        setPage(1);
    }

    return (
        <section>
            <h2>My Workouts</h2>

            <Link href="/workouts/new">Create New Workout</Link>

            <WorkoutFilters
                status={status}
                sort={sort}
                limit={limit}
                onApply={applyFilters}
            />

            {loading ? (
                <p>Loading your workouts...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : workouts.length === 0 ? (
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