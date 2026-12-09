"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function AuthHeader() {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getUser() {
            try {
                const response = await fetch("/api/auth/me");

                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                }
            } catch (error) {
                console.error("Unable to retrieve user:", error);
            } finally {
                setLoading(false);
            }
        }

        getUser();
    }, [pathname]);

    async function handleLogout() {
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            setUser(null);
            router.push("/login");
            router.refresh();
        } catch (error) {
            console.error("Unable to log out:", error);
        }
    }

    return (
        <header>
            <h1>WorkoutApp</h1>

            <nav>
                {loading ? null : user ? (
                    <>
                        <Link href="/workouts">My Workouts</Link>
                        <Link href="/workouts/new">Create New Workout</Link>
                        <span>Welcome, {user.name}</span>
                        <button onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <Link href="/login">Login</Link>
                )}
            </nav>
        </header>
    );
}