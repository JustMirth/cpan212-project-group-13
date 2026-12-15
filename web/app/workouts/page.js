import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import NotificationMessage from "@/components/NotificationMessage";
import MyWorkouts from "@/components/MyWorkouts";
import SharedWorkoutFeed from "@/components/SharedWorkoutFeed";

export default async function WorkoutPages() {
    let user = null;

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.getAll()
        .map(cookie => `${cookie.name}=${cookie.value}`)
        .join("; ");

    try {
        const authResponse = await fetch(
            `${process.env.API_URL}/api/auth/me`,
            {
                headers: { cookie: cookieHeader },
                cache: "no-store",
            }
        );

        if (authResponse.ok) {
            const authData = await authResponse.json();
            user = authData.user;
        }
    } catch {
        user = null;
    }

    if (!user) {
        redirect("/login");
    }

    return (
        <main>
            <NotificationMessage />
            <h1>Workouts</h1>
            <div className="workout-feeds">
                <section className="workout-feed">
                    <MyWorkouts user={user} />
                </section>
                <section className="workout-feed">
                    <SharedWorkoutFeed user={user} />
                </section>
            </div>
        </main>
    );
}