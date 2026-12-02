
import { useEffect, useState } from "react";
import { FaXmark } from "react-icons/fa6";

import NewsletterImage from "../assets/images/newsletter.png";

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">

      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-3xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center my-auto">

        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close Newsletter"
          className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 text-red-400 hover:text-red-600 text-2xl cursor-pointer transition"
        >
          <FaXmark />
        </button>

        {/* Image */}
        <div className="h-44 sm:h-60 md:h-80 overflow-hidden rounded-lg">
          <img
            src={NewsletterImage}
            alt="Fresh fruits"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center px-2 py-3 sm:py-5">

          <h2 className="text-2xl sm:text-3xl font-bold text-second mb-3 sm:mb-5">
            Newsletter.
          </h2>

          <p className="text-gray-500 text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 mb-4 sm:mb-6">
            Subscribe to Masterkart to stay updated.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="w-full flex flex-col items-center"
          >
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full border border-gray-200 rounded-lg px-3 sm:px-4 py-3 sm:py-4 outline-none focus:border-green transition-colors text-second text-sm sm:text-base"
            />

            <button
              type="submit"
              className="bg-green text-white font-semibold px-7 py-3 rounded-lg mt-5 sm:mt-8 hover:opacity-90 transition cursor-pointer w-full sm:w-auto"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
