"use client";

import { useRouter } from "next/navigation";

export default function WorkoutFilters({ status, sort, limit, prefix = "" }) {
    const router = useRouter();

    const statusKey = prefix ? `${prefix}Status` : "status";
    const sortKey = prefix ? `${prefix}Sort` : "sort";
    const pageKey = prefix ? `${prefix}Page` : "page";
    const limitKey = prefix ? `${prefix}Limit` : "limit";

    function handleSubmit(event) {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        const params = new URLSearchParams(window.location.search);

        params.set(sortKey, form.get("sort"));
        params.set(pageKey, "1");
        params.set(limitKey, limit);

        const selectedStatus = form.get("status");

        if (selectedStatus) {
            params.set(statusKey, selectedStatus);
        } else {
            params.delete(statusKey);
        }

        router.push(`/workouts?${params.toString()}`);
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor={`${prefix}status`}>Filter by Status:</label>
            <select
                id={`${prefix}status`}
                name="status"
                defaultValue={status}
            >
                <option value="">All statuses</option>
                <option value="planned">Planned</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
            </select>

            <label htmlFor={`${prefix}sort`}>Sort by:</label>
            <select
                id={`${prefix}sort`}
                name="sort"
                defaultValue={sort}
            >
                <option value="date">Date (Oldest First)</option>
                <option value="-date">Date (Newest First)</option>
                <option value="name">Name (A-Z)</option>
                <option value="-name">Name (Z-A)</option>
                <option value="createdAt">Date Created (Oldest First)</option>
                <option value="-createdAt">Date Created (Newest First)</option>
            </select>

            <button type="submit">Apply</button>
        </form>
    );
}