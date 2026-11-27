import ButtonTopNav from "../components/ButtonTopNav";
import Logo from "../components/Logo";
import NavbarTwo from "../components/NavbarTwo";
import NavbarFour from "./NavbarFour";
import NavbarThree from "./NavbarThree";

export default function Navbar() {
  return (
    <nav>
      <div className="flex bg-black px-7 py-2  justify-between">
        <Logo />
        <ButtonTopNav name="Buy Now" />
      </div>
        <div>
            <NavbarTwo/>
        </div>
        <div className="pt-5">
          <NavbarThree/>
        </div>
        <div className="pt-3">
          <NavbarFour/>
        </div>
    </nav>
  );
}
