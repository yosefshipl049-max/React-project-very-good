
import Logo from "../assets/images/logo.png";
import { CiSearch } from "react-icons/ci";

import LoginIn from "../components/LoginIn";
import HartNavbarThree from "../components/HartNavbarThree";
import ShoppingNavbarThree from "../components/ShoppingNavbarThree";
import CompareNavbarThree from "../components/CompareNavbarThree";

export default function NavbarThree() {
  return (
<nav className="flex w-full flex-wrap items-center justify-between gap-3 px-2 min-[375px]:px-3 min-[501px]:px-4 min-[768px]:px-6 min-[993px]:px-8 min-[1200px]:px-10 min-[1400px]:px-25 py-4 min-[1400px]:py-5">

      {/* Logo */}
      <div
        className="
          flex w-full shrink-0 justify-center
          min-[501px]:w-auto
          min-[501px]:justify-start
        "
      >
        <img
          className="w-28 cursor-pointer object-contain sm:w-32"
          src={Logo}
          alt="Logo"
        />
      </div>

      {/* Search */}
      <div
        className="
          flex w-full min-w-0 items-center
          rounded-lg border border-gray-200
          px-3 transition-colors
          focus-within:border-green

          min-[501px]:w-auto
          min-[501px]:flex-1
          min-[501px]:max-w-xl

          sm:px-4
        "
      >
        <input
          type="search"
          placeholder="Search Products..."
          className="
            w-full min-w-0
            py-2.5 text-xs
            text-second outline-none
            placeholder:text-gray-400
            sm:py-3 sm:text-sm
          "
        />

        <CiSearch
          className="
            shrink-0 cursor-pointer
            text-xl text-second
            sm:text-2xl
          "
        />
      </div>

      {/* Desktop Icons */}
      <div
        className="
          hidden shrink-0 items-center
          justify-end gap-3
          min-[993px]:flex
          min-[1200px]:gap-4
          min-[1400px]:gap-5
        "
      >
        <LoginIn />
        <HartNavbarThree />
        <CompareNavbarThree />
        <ShoppingNavbarThree />
      </div>

    </nav>
  );
}
