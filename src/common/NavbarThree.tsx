
import Logo from "../assets/images/logo.png";
import { CiSearch } from "react-icons/ci";
import LoginIn from "../components/LoginIn";
import HartNavbarThree from "../components/HartNavbarThree";
import ShoppingNavbarThree from "../components/ShoppingNavbarThree";
import CompareNavbarThree from "../components/CompareNavbarThree";

export default function NavbarThree() {
  return (
    <nav className="flex items-center justify-between gap-8 px-25 py-5">
      {/* Logo */}
      <div className="shrink-0">
        <img
          className="w-32 cursor-pointer object-contain"
          src={Logo}
          alt="Logo"
        />
      </div>

      {/* Search */}
      <div className="flex items-center border border-gray-200 rounded-lg px-4 w-full max-w-xl focus-within:border-green transition-colors">
        <input
          type="search"
          placeholder="Search Products..."
          className="outline-none py-3 w-full text-sm text-second placeholder:text-gray-400"
        />

        <CiSearch className="text-2xl text-second cursor-pointer shrink-0" />
      </div>

      {/* Navbar Links */}
      <div className="flex items-center justify-end gap-5 shrink-0">
        <LoginIn />
        <HartNavbarThree />
        <CompareNavbarThree />
        <ShoppingNavbarThree />
      </div>
    </nav>
  );
}
