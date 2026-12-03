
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

      const { error: profileError } = await supabase
        .from("profiles")
        .upsert({
          id: data.user.id,
          first_name: formData.firstName.trim(),
          last_name: formData.lastName.trim(),
          phone: formData.phone.trim(),
        });

      if (profileError) throw profileError;

      // منع الدخول التلقائي بعد إنشاء الحساب
      if (data.session) {
        const { error: signOutError } =
          await supabase.auth.signOut({ scope: "local" });

        if (signOutError) throw signOutError;
      }

      // الانتقال إلى صفحة تسجيل الدخول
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
    <section className="flex min-h-screen items-center justify-center bg-[#F8F8FB] px-4 py-12">
      <div className="w-full max-w-[520px] rounded-2xl bg-white p-6 shadow-lg sm:p-10">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-[#4B5966]">
            Create Account
          </h1>

          <p className="text-sm text-gray-500">
            Create your account to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* First Name & Last Name */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                First Name
              </label>

              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                autoComplete="given-name"
                required
                className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Last Name
              </label>

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                autoComplete="family-name"
                required
                className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              autoComplete="tel"
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="new-password"
              minLength={6}
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              autoComplete="new-password"
              minLength={6}
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5CAF90]"
            />
          </div>

          {/* Message */}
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

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#5CAF90] py-3 font-semibold text-white transition hover:bg-[#4B5966] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/customer-login"
            className="font-semibold text-[#5CAF90] transition hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
