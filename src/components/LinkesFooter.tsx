
import Logo from "../assets/images/logo.png";
import Apple from "../assets/images/apple.png";
import Andorid from "../assets/images/android.png";
import Category from "./Category";
import Company from "./Company";
import Account from "./Account";
import Contact from "./Contact";

const LinkClass = `flex items-center text-second py-2 px-25 justify-between`;



export default function LinkesFooter() {
  return (
    <footer
      className={`${LinkClass} grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-10 justify-center items-start`}
    >
      <div className="flex flex-col gap-5 overflow-hidden">
        <img className="w-max" src={Logo} alt="Logo" />

        <p className="font-normal leading-7 [word-spacing:2px]">
          Grabit is the biggest market of grocery products. Get your daily needs
          from our store.
        </p>

        <div className="flex gap-3 w-full">
          <img
            className="w-max object-cover h-12 rounded-lg cursor-pointer"
            src={Apple}
            alt="Apple"
          />
          <img
            className="w-max object-cover h-12 rounded-lg cursor-pointer"
            src={Andorid}
            alt="Andorid"
          />
        </div>
      </div>

    <Category/>
    <Company/>
    <Account/>
    <Contact/>

    </footer>
  );
}
