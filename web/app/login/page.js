import LoginForm from "@/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
    return (
        <main>
            <LoginForm />

            <p>
                Don't have an account?{" "}
                <Link href="/register">Register here</Link>
            </p>
        </main>
    );
}