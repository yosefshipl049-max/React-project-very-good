
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaRegUser,
  FaShoppingBag,
  FaHeart,
  FaShoppingCart,
  FaSignOutAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import { supabase } from "../lib/supabase";

type UserData = {
  id: string;
  created_at: string;
  user_metadata?: {
    first_name?: string;
    firstName?: string;
    full_name?: string;
    name?: string;
    last_name?: string;
    phone?: string;
  };
};

function getMembershipDuration(createdAt: string, now: number) {
  const elapsed = Math.max(0, now - new Date(createdAt).getTime());

  const totalSeconds = Math.floor(elapsed / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  if (totalSeconds < 60) {
    return `مسجل منذ ${totalSeconds} ثانية`;
  }

  if (totalMinutes < 60) {
    if (totalMinutes === 1) return "مسجل منذ دقيقة واحدة";
    if (totalMinutes === 2) return "مسجل منذ دقيقتين";
    if (totalMinutes <= 10) return `مسجل منذ ${totalMinutes} دقائق`;
    return `مسجل منذ ${totalMinutes} دقيقة`;
  }

  if (totalHours < 24) {
    let duration = "";

    if (totalHours === 1) duration = "ساعة واحدة";
    else if (totalHours === 2) duration = "ساعتين";
    else if (totalHours <= 10) duration = `${totalHours} ساعات`;
    else duration = `${totalHours} ساعة`;

    const minutes = totalMinutes % 60;

    if (minutes > 0) duration += ` و ${minutes} دقيقة`;

    return `مسجل منذ ${duration}`;
  }

  if (totalDays === 1) return "مسجل منذ يوم واحد";
  if (totalDays === 2) return "مسجل منذ يومين";
  if (totalDays <= 10) return `مسجل منذ ${totalDays} أيام`;

  return `مسجل منذ ${totalDays} يوم`;
}

export default function LoginIn() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [firstName, setFirstName] = useState("");
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    let mounted = true;
    let requestId = 0;

    async function loadUser(authUser: UserData | null) {
      const currentRequest = ++requestId;

      if (!authUser) {
        if (mounted) {
          setUser(null);
          setFirstName("");
          setLoading(false);
        }
        return;
      }

      if (mounted) {
        setUser(authUser);
        setLoading(true);
      }

      const metadata = authUser.user_metadata;

      const metadataName = (
        metadata?.first_name ||
        metadata?.firstName ||
        metadata?.full_name?.trim().split(/\s+/)[0] ||
        metadata?.name?.trim().split(/\s+/)[0] ||
        ""
      ).trim();

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("first_name")
        .eq("id", authUser.id)
        .maybeSingle();

      if (!mounted || currentRequest !== requestId) return;

      if (profileError) {
        console.error("Profile loading error:", profileError.message);
      }

      const savedName = profile?.first_name?.trim() || "";
      const finalName = savedName || metadataName;

      setFirstName(finalName);

      if (!savedName && metadataName) {
        const { error: saveError } = await supabase
          .from("profiles")
          .upsert(
            {
              id: authUser.id,
              first_name: metadataName,
              last_name: metadata?.last_name || null,
              phone: metadata?.phone || null,
            },
            { onConflict: "id" },
          );

        if (!mounted || currentRequest !== requestId) return;

        if (saveError) {
          console.error("Profile saving error:", saveError.message);
        }
      }

      if (mounted && currentRequest === requestId) {
        setLoading(false);
      }
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setOpen(false);

      setTimeout(() => {
        void loadUser(session?.user as UserData | null);
      }, 0);
    });

    async function getCurrentSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Session loading error:", error.message);
        await loadUser(null);
        return;
      }

      await loadUser(data.session?.user as UserData | null);
    }

    void getCurrentSession();

    return () => {
      mounted = false;
      requestId++;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const updateTime = () => setNow(Date.now());

    const timer = setInterval(updateTime, 1000);

    document.addEventListener("visibilitychange", updateTime);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", updateTime);
    };
  }, []);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      return;
    }

    setOpen(false);
  }

  const displayName = firstName || "أضف اسمك";
  const firstLetter = displayName.charAt(0).toUpperCase();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Account"
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-0 text-second transition-colors duration-300 hover:text-green min-[993px]:gap-3"
      >
        {user && !loading ? (
          <span className="flex size-9 items-center justify-center rounded-full bg-green text-lg font-bold text-white sm:size-10">
            {firstLetter}
          </span>
        ) : (
          <FaRegUser className="text-lg sm:text-2xl" />
        )}

        <span className="hidden flex-col text-left text-[14px] min-[993px]:flex">
          Account
          <span className="font-bold leading-3 text-black">
            {loading ? "Loading..." : user ? displayName : "Login"}
          </span>
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-4 w-[290px] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl sm:w-[330px]">
          {user ? (
            <>
              <div className="bg-[#F8F8FB] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-green text-2xl font-bold text-white">
                    {firstLetter}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-second">
                      {displayName}
                    </h3>

                    <p className="text-xs text-gray-500">
                      عضو في المتجر
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg bg-white p-3">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-second">
                    <FaCalendarAlt className="text-green" />
                    مدة عضويتك
                  </div>

                  <p className="text-lg font-bold text-green">
                    {getMembershipDuration(user.created_at, now)}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    منذ إنشاء حسابك
                  </p>
                </div>
              </div>

              <div className="p-3">
                <Link
                  to="/cart"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-second transition-colors hover:bg-[#F8F8FB] hover:text-green"
                >
                  <FaShoppingCart />
                  سلة التسوق
                </Link>

                <Link
                  to="/wishlist"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-second transition-colors hover:bg-[#F8F8FB] hover:text-green"
                >
                  <FaHeart />
                  المفضلة
                </Link>

                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-second transition-colors hover:bg-[#F8F8FB] hover:text-green"
                >
                  <FaShoppingBag />
                  إتمام الشراء
                </Link>

                <div className="my-2 border-t border-gray-100" />

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-500 transition-colors hover:bg-red-50"
                >
                  <FaSignOutAlt />
                  تسجيل الخروج
                </button>
              </div>
            </>
          ) : (
            <div className="p-5">
              <h3 className="mb-2 text-lg font-bold text-second">
                مرحباً بك!
              </h3>

              <p className="mb-4 text-sm text-gray-500">
                سجل الدخول للاستمتاع بجميع خدمات المتجر.
              </p>

              <Link
                to="/customer-login"
                onClick={() => setOpen(false)}
                className="mb-2 block rounded-lg bg-green px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#489879]"
              >
                تسجيل الدخول
              </Link>

              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className="block rounded-lg border border-green px-4 py-3 text-center text-sm font-semibold text-green transition-colors hover:bg-green hover:text-white"
              >
                إنشاء حساب جديد
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
