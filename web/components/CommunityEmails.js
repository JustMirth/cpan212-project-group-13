"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CommunityEmails() {
    const [emails, setEmails] = useState([]);
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    async function loadEmails() {
        try {
            const response = await fetch("/api/community/emails", {
                cache: "no-store",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error?.message || "Unable to load emails.");
            }

            setEmails(data.emails);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadEmails();
    }, []);

    async function handleAdd(event) {
        event.preventDefault();
        setError("");

        try {
            const response = await fetch("/api/community/emails", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error?.message || "Unable to add email.");
            }

            setEmails(data.emails);
            router.refresh();
            setEmail("");
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleRemove(selectedEmail) {
        setError("");

        try {
            const response = await fetch(
                `/api/community/emails/${encodeURIComponent(selectedEmail)}`,
                { method: "DELETE" }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error?.message || "Unable to remove email.");
            }

            setEmails(data.emails);
            router.refresh();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div>
            <p>Choose Who Appears in Your Community Feed</p>

            <form onSubmit={handleAdd}>
                <label htmlFor="community-email">Email Address</label>
                <input
                    id="community-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter someone's email"
                    required
                />
                <button type="submit">Add Email</button>
            </form>

            {error && <p role="alert">{error}</p>}

            <h4>Selected Emails</h4>

            {loading ? (
                <p>Loading emails...</p>
            ) : emails.length === 0 ? (
                <p>You haven't added anyone yet.</p>
            ) : (
                emails.map((savedEmail) => (
                    <div key={savedEmail}>
                        <span>{savedEmail}</span>
                        <button
                            type="button"
                            onClick={() => handleRemove(savedEmail)}
                        >
                            Remove
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}