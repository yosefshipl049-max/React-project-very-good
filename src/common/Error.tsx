import { Lottie } from "lottie-react";
import ErrorAnimation from "../assets/lottiFile/Error 404.json";
import { Link, useRouteError } from "react-router-dom";

export default function Error() {
  const error: unknown = useRouteError();

  let errorMessage = "An unexpected error occurred";

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    errorMessage = error.message;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <div className="w-80">
        <Lottie src={ErrorAnimation} loop={true} autoplay={true} />
      </div>

      <h1 className="text-3xl font-bold text-gray-800">
        Something Went Wrong!
      </h1>

      <p className="text-gray-500">{errorMessage}</p>

      <Link
        to="/"
        className="bg-[#4bb58f] text-white px-6 py-3 rounded-lg hover:bg-[#389b77] transition-all"
      >
        Back To Home
      </Link>
    </div>
  );
}
