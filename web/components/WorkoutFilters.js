"use client";

export default function WorkoutFilters({
    status,
    sort,
    limit,
    prefix = "",
    onApply,
}) {
    function handleSubmit(event) {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        onApply({
            status: form.get("status"),
            sort: form.get("sort"),
            limit,
        });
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