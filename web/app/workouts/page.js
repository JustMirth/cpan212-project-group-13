import { cookies } from "next/headers";
import NotificationMessage from "@/components/NotificationMessage";
import MyWorkouts from "@/components/MyWorkouts";
import SharedWorkoutFeed from "@/components/SharedWorkoutFeed";
import { redirect } from "next/navigation";

export default async function WorkoutPages({ searchParams }) {
    const params = await searchParams;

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

        console.log("AUTH STATUS:", authResponse.status);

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
                    <MyWorkouts searchParams={params} user={user} />
                </section>

                <section className="workout-feed">
                    <SharedWorkoutFeed searchParams={params} user={user} />
                </section>
            </div>
        </main>
    );
}