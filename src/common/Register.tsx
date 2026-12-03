
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setError(false);

    const email = formData.email.trim().toLowerCase();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !email ||
      !formData.phone.trim()
    ) {
      setError(true);
      setMessage("من فضلك أكمل جميع البيانات");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(true);
      setMessage("كلمتا المرور غير متطابقتين");
      return;
    }

    if (formData.password.length < 6) {
      setError(true);
      setMessage("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    try {
      setLoading(true);

      const { data, error: signUpError } =
        await supabase.auth.signUp({
          email,
          password: formData.password,
          options: {
            data: {
              first_name: formData.firstName.trim(),
              last_name: formData.lastName.trim(),
              phone: formData.phone.trim(),
            },
          },
        });

      if (signUpError) throw signUpError;

      if (!data.user) {
        throw new Error("لم يتم إنشاء الحساب، حاول مرة أخرى");
      }

      // حفظ بيانات المستخدم في جدول profiles
      const { error: profileError } = await supabase
        .from("profiles")
        .upsert({
          id: data.user.id,
          first_name: formData.firstName.trim(),
          last_name: formData.lastName.trim(),
          phone: formData.phone.trim(),
        });

      if (profileError) throw profileError;

      // منع الدخول التلقائي بعد التسجيل
      if (data.session) {
        const { error: signOutError } =
          await supabase.auth.signOut({ scope: "local" });

        if (signOutError) throw signOutError;
      }

      // الانتقال إلى تسجيل الدخول مع إرسال البريد
      navigate("/customer-login", {
        replace: true,
        state: {
          email,
          registered: true,
        },
      });
    } catch (err) {
      setError(true);

      setMessage(
        err instanceof Error
          ? err.message
          : "حدث خطأ أثناء إنشاء الحساب"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white shadow-md rounded-xl p-6 sm:p-8"
      >
        <h1 className="text-3xl font-bold text-second mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 mb-7">
          Create your account to get started
        </p>

        <div className="space-y-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-green-500"
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-green-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-green-500"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-green-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-green-500"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            minLength={6}
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-green-500"
          />
        </div>

        {message && (
          <p
            className={`mt-4 text-sm ${
              error ? "text-red-500" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg font-semibold transition disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Register"}
        </button>

        <p className="text-center text-gray-500 mt-5">
          Already have an account?{" "}
          <Link
            to="/customer-login"
            className="text-green-600 font-semibold"
          >
            Login
          </Link>
        </p>
      </form>
    </section>
  );
}
