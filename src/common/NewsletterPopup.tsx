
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
    <div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4">

      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-3xl p-5 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close Newsletter"
          className="absolute top-3 right-3 text-red-400 hover:text-red-600 text-2xl cursor-pointer transition"
        >
          <FaXmark />
        </button>

        {/* Image */}
        <div className="h-72 md:h-80 overflow-hidden rounded-lg">
          <img
            src={NewsletterImage}
            alt="Fresh fruits"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center px-2 py-5">

          <h2 className="text-3xl font-bold text-second mb-5">
            Newsletter.
          </h2>

          <p className="text-gray-500 text-lg leading-8 mb-6">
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
              className="w-full border border-gray-200 rounded-lg px-4 py-4 outline-none focus:border-green transition-colors text-second"
            />

            <button
              type="submit"
              className="bg-green text-white font-semibold px-7 py-3 rounded-lg mt-8 hover:opacity-90 transition cursor-pointer"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
