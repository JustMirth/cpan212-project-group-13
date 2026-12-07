import RegisterForm from "@/components/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <main>
            <RegisterForm />

            <p>
                Already have an account?{" "}
                <Link href="/login">Login here</Link>
            </p>
        </main>
    );
}