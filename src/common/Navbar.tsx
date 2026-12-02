
import ButtonTopNav from "../components/ButtonTopNav";
import Logo from "../components/Logo";
import NavbarTwo from "../components/NavbarTwo";
import NavbarFour from "./NavbarFour";
import NavbarThree from "./NavbarThree";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),40px)]";

export default function Navbar() {
  return (
    <nav className="w-full">
      {/* Top Navbar */}
      <div
        className={`flex w-full items-center justify-between gap-3 bg-black py-2 ${responsivePadding}`}
      >
        <Logo />
        <ButtonTopNav name="Buy Now" />
      </div>

      {/* Navbar Two */}
      <div className="w-full">
        <NavbarTwo />
      </div>

      {/* Navbar Three */}
      <div className="w-full pt-3 sm:pt-4">
        <NavbarThree />
      </div>

      {/* Navbar Four */}
      <div className="w-full pt-2 sm:pt-3">
        <NavbarFour />
      </div>
    </nav>
  );
}
