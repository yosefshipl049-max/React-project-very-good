
import { useState } from "react";
import { FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp, FaAngleDown } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const LinkClass = `flex items-center text-second py-2 px-25 justify-between`;

type TPage = {
  name: string;
  path: string;
  icon: string;
  id: string;
};

const pagesNav_2: TPage[] = [
  { name: "Help?", path: "/help", icon: "", id: "help" },
  { name: "Track Order?", path: "/track", icon: "", id: "track" },
];

const dropdownLinkClass =
  "block whitespace-nowrap rounded-md px-3 py-2 transition-all duration-300 hover:bg-green hover:text-white";

export default function NavbarTwo() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className={`bg-kohli ${LinkClass}`}>
      <div className="flex gap-3">
        <p className="cursor-pointer flex gap-1.5 items-center">
          <FiPhoneCall /> +91 987 654 3210
        </p>

        <p className="cursor-pointer flex gap-1.5 items-center">
          <FaWhatsapp /> +91 987 654 3210
        </p>
      </div>

      <div>
        <p>World's Fastest Online Shopping Destination</p>
      </div>

      <ul className="flex items-center gap-5">
        {pagesNav_2.map((el) => (
          <li key={el.id}>
            <NavLink
              to={el.path}
              onClick={() => {
                setActiveItem(el.id);
                setOpenMenu(null);
              }}
              className={() =>
                `flex items-center gap-1 duration-300 hover:text-green ${
                  activeItem === el.id ? "active" : ""
                }`
              }
            >
              {el.name}
              {el.icon}
            </NavLink>
          </li>
        ))}

        <li className="relative">
          <button
            type="button"
            onClick={() => toggleMenu("language")}
            className={`flex gap-1 items-center transition-colors duration-300 hover:text-green cursor-pointer ${
              activeItem === "language" ? "active" : ""
            }`}
          >
            English
            <FaAngleDown
              className={`transition-transform duration-300 ${
                openMenu === "language" ? "rotate-180" : ""
              }`}
            />
          </button>

          {openMenu === "language" && (
            <div className="absolute flex flex-col bg-white rounded-lg shadow-lg border border-gray-100 top-[120%] left-[-50%] z-50 min-w-36 p-2">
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

        <li className="relative">
          <button
            type="button"
            onClick={() => toggleMenu("currency")}
            className={`flex cursor-pointer gap-1 items-center transition-colors duration-300 hover:text-green ${
              activeItem === "currency" ? "active" : ""
            }`}
          >
            Dollar
            <FaAngleDown
              className={`transition-transform duration-300 ${
                openMenu === "currency" ? "rotate-180" : ""
              }`}
            />
          </button>

          {openMenu === "currency" && (
            <div className="absolute flex flex-col bg-white rounded-lg shadow-lg border border-gray-100 top-[120%] left-[-50%] z-50 min-w-36 p-2">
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
    </nav>
  );
}
