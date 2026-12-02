
import { useState } from "react";
import { FiPhoneCall, FiMail } from "react-icons/fi";
import {
  FaAngleDown,
  FaBars,
  FaXmark,
} from "react-icons/fa6";
import { NavLink } from "react-router-dom";

import LoginIn from "../components/LoginIn";
import HartNavbarThree from "../components/HartNavbarThree";
import CompareNavbarThree from "../components/CompareNavbarThree";
import ShoppingNavbarThree from "../components/ShoppingNavbarThree";
import LinksNavFour from "../components/LinksNavFour";

const pagesNav_2 = [
  { name: "Help?", path: "/help", id: "help" },
  { name: "Track Order?", path: "/track", id: "track" },
];

const contactEmail = "YOUR_EMAIL@example.com";

const dropdownLinkClass =
  "block whitespace-nowrap rounded-md px-3 py-2 transition-all duration-300 hover:bg-green hover:text-white";

export default function NavbarTwo() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = (menu: string) => {
    setOpenMenu((current) => current === menu ? null : menu);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="w-full bg-kohli px-2 min-[375px]:px-3 min-[501px]:px-4 min-[768px]:px-6 min-[993px]:px-8 min-[1200px]:px-10 min-[1400px]:px-25 py-2 text-second">

        {/* Mobile Navbar */}
        <div className="flex w-full flex-nowrap items-center justify-between gap-1 min-[993px]:hidden">

          {/* Phone and Email: 766px to 992px */}
          <div className="hidden min-[766px]:flex min-w-0 items-center gap-1.5 text-[9px] sm:gap-3 sm:text-xs">

            <p className="flex shrink-0 items-center gap-1 whitespace-nowrap">
              <FiPhoneCall />
              +91 987 654 3210
            </p>

            <a
              href={`mailto:${contactEmail}`}
              className="flex min-w-0 items-center gap-1 whitespace-nowrap"
            >
              <FiMail />
              <span className="truncate">{contactEmail}</span>
            </a>

          </div>

          {/* Menu Icon: 765px and below - Left */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="flex shrink-0 cursor-pointer items-center justify-center text-second transition-colors duration-300 hover:text-green min-[766px]:hidden"
          >
            <FaBars className="text-xl" />
          </button>

          {/* Store Icons - Right */}
          <div className="flex shrink-0 items-center justify-end gap-1.5 min-[381px]:gap-2 sm:gap-3">

            <LoginIn />
            <HartNavbarThree />
            <CompareNavbarThree />
            <ShoppingNavbarThree />

            {/* Menu Icon: 766px to 992px - Right */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="hidden shrink-0 cursor-pointer items-center justify-center text-second transition-colors duration-300 hover:text-green min-[766px]:flex"
            >
              <FaBars className="text-xl sm:text-2xl" />
            </button>

          </div>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 min-[993px]:flex">

          {/* Contact */}
          <div className="flex flex-wrap items-center gap-x-4 text-xs lg:text-sm">

            <p className="flex items-center gap-1.5 whitespace-nowrap">
              <FiPhoneCall />
              +91 987 654 3210
            </p>

            <a
              href={`mailto:${contactEmail}`}
              className="flex items-center gap-1.5 whitespace-nowrap"
            >
              <FiMail />
              {contactEmail}
            </a>

          </div>

          {/* Center Text */}
          <div className="hidden text-center text-sm min-[1400px]:flex-1 min-[1400px]:block">
            World's Fastest Online Shopping Destination
          </div>

          {/* Desktop Links */}
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs lg:gap-x-5 lg:text-sm">

            {pagesNav_2.map((el) => (
              <li key={el.id}>
                <NavLink
                  to={el.path}
                  onClick={() => {
                    setActiveItem(el.id);
                    setOpenMenu(null);
                  }}
                  className={() =>
                    `flex items-center gap-1 transition-colors duration-300 hover:text-green ${
                      activeItem === el.id ? "active" : ""
                    }`
                  }
                >
                  {el.name}
                </NavLink>
              </li>
            ))}

            {/* Language */}
            <li className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("language")}
                aria-expanded={openMenu === "language"}
                className="flex cursor-pointer items-center gap-1 transition-colors duration-300 hover:text-green"
              >
                English
                <FaAngleDown
                  className={`transition-transform duration-300 ${
                    openMenu === "language" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "language" && (
                <div className="absolute left-0 top-full z-50 mt-2 flex min-w-36 flex-col rounded-lg border border-gray-100 bg-white p-2 shadow-lg">
                  <p
                    className={`${dropdownLinkClass} cursor-pointer`}
                    onClick={() => {
                      setActiveItem("language");
                      setOpenMenu(null);
                    }}
                  >
                    English
                  </p>

                  <p
                    className={`${dropdownLinkClass} cursor-pointer`}
                    onClick={() => {
                      setActiveItem("language");
                      setOpenMenu(null);
                    }}
                  >
                    Italiano
                  </p>
                </div>
              )}
            </li>

            {/* Currency */}
            <li className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("currency")}
                aria-expanded={openMenu === "currency"}
                className="flex cursor-pointer items-center gap-1 transition-colors duration-300 hover:text-green"
              >
                Dollar
                <FaAngleDown
                  className={`transition-transform duration-300 ${
                    openMenu === "currency" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "currency" && (
                <div className="absolute right-0 top-full z-50 mt-2 flex min-w-36 flex-col rounded-lg border border-gray-100 bg-white p-2 shadow-lg">
                  <p
                    className={`${dropdownLinkClass} cursor-pointer`}
                    onClick={() => {
                      setActiveItem("currency");
                      setOpenMenu(null);
                    }}
                  >
                    <span className="flex items-center gap-2">
                      USD <span>$</span>
                    </span>
                  </p>

                  <p
                    className={`${dropdownLinkClass} cursor-pointer`}
                    onClick={() => {
                      setActiveItem("currency");
                      setOpenMenu(null);
                    }}
                  >
                    <span className="flex items-center gap-2">
                      EUR <span>€</span>
                    </span>
                  </p>
                </div>
              )}
            </li>

          </ul>
        </div>
      </nav>

      {/* Mobile Side Drawer */}
      <div
        className={`fixed inset-0 z-[100] min-[993px]:hidden ${
          menuOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        {/* Overlay */}
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute left-0 top-0 flex h-full w-[min(360px,85vw)] flex-col bg-white shadow-2xl transition-transform duration-500 ease-in-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="text-lg font-bold text-gray-800">
              Menu
            </h2>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="flex size-9 items-center justify-center rounded-lg text-gray-600 transition-colors duration-300 hover:bg-gray-100 hover:text-green"
            >
              <FaXmark className="text-xl" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-2">
            <LinksNavFour
              mobile
              onNavigate={closeMenu}
            />
          </div>
        </aside>
      </div>
    </>
  );
}
