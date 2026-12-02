import { useState } from "react";

import Logo from "../assets/images/logo.png";
import Apple from "../assets/images/apple.png";
import Andorid from "../assets/images/android.png";

import Category from "./Category";
import Company from "./Company";
import Account from "./Account";
import Contact from "./Contact";

const responsivePadding = "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

const footerSections = [
  { id: "category", title: "Category", Component: Category },
  { id: "company", title: "Company", Component: Company },
  { id: "account", title: "Account", Component: Account },
  { id: "contact", title: "Contact", Component: Contact },
];

export default function LinkesFooter() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection((current) => (current === id ? null : id));
  };

  return (
    <footer
      className={`
        grid w-full grid-cols-1
        items-start gap-5
        py-8 text-second

        min-[501px]:gap-6

        min-[993px]:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]
        min-[993px]:gap-8

        min-[1200px]:gap-10
        ${responsivePadding}
      `}
    >
      {/* Logo Section */}
      <div
        className="
          col-span-1 flex min-w-0 flex-col items-center
          gap-5 text-center

          min-[993px]:items-start
          min-[993px]:text-left
        "
      >
        <img className="w-36 max-w-full object-contain" src={Logo} alt="Logo" />

        <p className="max-w-md text-sm font-normal leading-7 [word-spacing:2px]">
          Grabit is the biggest market of grocery products. Get your daily needs
          from our store.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 min-[993px]:justify-start">
          <img
            className="h-12 max-w-[48%] cursor-pointer rounded-lg object-contain"
            src={Apple}
            alt="Apple"
          />

          <img
            className="h-12 max-w-[48%] cursor-pointer rounded-lg object-contain"
            src={Andorid}
            alt="Android"
          />
        </div>
      </div>

      {/* Desktop Footer Links */}
      {footerSections.map(({ id, Component }) => (
        <div key={id} className="hidden min-w-0 min-[993px]:block">
          <Component />
        </div>
      ))}

      {/* Mobile Accordion */}
      <div className="col-span-1 flex w-full flex-col gap-3 min-[993px]:hidden">
        {footerSections.map(({ id, title, Component }) => {
          const isOpen = openSection === id;

          return (
            <div key={id} className="w-full border-b border-gray-200">
              <button
                type="button"
                onClick={() => toggleSection(id)}
                aria-expanded={isOpen}
                className="
                  flex w-full cursor-pointer
                  items-center justify-between
                  py-4 text-left font-semibold
                "
              >
                <span>{title}</span>

                <svg
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="m6 9 6 6 6-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {isOpen && (
                <div
                  className="
                              pb-4
                              [&>div>p:first-child]:hidden
                              [&>div>hr]:hidden
                            "
                >
                  <Component />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </footer>
  );
}
