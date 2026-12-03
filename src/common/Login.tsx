
import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      if (loginError) {
        if (
          loginError.message.toLowerCase().includes("email not confirmed")
        ) {
          setError(
            "من فضلك أكد بريدك الإلكتروني أولاً، ثم حاول تسجيل الدخول."
          );
        } else if (
          loginError.message.toLowerCase().includes("invalid login credentials")
        ) {
          setError("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
        } else {
          setError("تعذر تسجيل الدخول حاليًا. حاول مرة أخرى بعد قليل.");
        }

        return;
      }

      navigate("/");
    } catch {
      setError("حدث خطأ أثناء تسجيل الدخول. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white shadow-md rounded-xl p-6 sm:p-8"
      >
        <h1 className="text-3xl font-bold text-second mb-2">
          Login
        </h1>

        <p className="text-gray-500 mb-7">
          Sign in to your account and continue shopping
        </p>

        <div className="mb-5">
          <label className="block text-second mb-2">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
            className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-green"
          />
        </div>

        <div className="mb-5">
          <label className="block text-second mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-green"
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-4 bg-red-50 rounded-lg p-3">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green text-white py-3 rounded-lg font-semibold hover:opacity-90 transition cursor-pointer disabled:opacity-50"
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-green font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>
      </form>
    </section>
  );
}
