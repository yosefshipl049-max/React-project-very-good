
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

type LoginState = {
  email?: string;
  registered?: boolean;
};

export default function CustomerLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LoginState | null;

  const [email, setEmail] = useState(state?.email ?? "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(
    state?.registered
      ? "تم إنشاء حسابك بنجاح، سجل الدخول الآن"
      : "",
  );
  const [error, setError] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      if (loginError) {
        const errorMessage = loginError.message.toLowerCase();

        if (errorMessage.includes("invalid login credentials")) {
          throw new Error("البريد الإلكتروني أو كلمة المرور غير صحيحة");
        }

        if (errorMessage.includes("email not confirmed")) {
          throw new Error("البريد الإلكتروني غير مؤكد");
        }

        throw new Error("حدث خطأ أثناء تسجيل الدخول، حاول مرة أخرى");
      }

      setMessage("تم تسجيل الدخول بنجاح");

      setTimeout(() => {
        navigate("/", { replace: true });
      }, 1000);
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error
          ? err.message
          : "حدث خطأ أثناء تسجيل الدخول",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#F8F8FB] px-4 py-12">
      <div className="w-full max-w-[480px] rounded-2xl bg-white p-6 shadow-lg sm:p-10">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-[#4B5966]">
            Welcome Back
          </h1>

          <p className="text-sm text-gray-500">
            Login to your customer account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
            />
          </div>

          {message && (
            <p
              className={`rounded-lg p-3 text-sm ${
                error
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-green-600"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#5CAF90] py-3 font-semibold text-white transition hover:bg-[#4B5966] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#5CAF90] hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
