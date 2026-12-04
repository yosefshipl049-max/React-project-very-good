
import { useEffect, useState } from "react";
import {useLocation } from "react-router-dom";
import { IoLocationOutline } from "react-icons/io5";
import { FaAngleDown, FaPlus } from "react-icons/fa6";

const locations = [
  { name: "New York", path: "/location/new-york" },
  { name: "Los Angeles", path: "/location/los-angeles" },
  { name: "Chicago", path: "/location/chicago" },
  { name: "Houston", path: "/location/houston" },
  { name: "San Francisco", path: "/location/san-francisco" },
  { name: "Washington", path: "/location/washington" },
];

export default function ButtonTwoNavFour() {
  const location = useLocation();

  const [selected, setSelected] = useState<number>(() => {
    const index = locations.findIndex(
      (item) => item.path === window.location.pathname
    );

    return index >= 0 ? index : 0;
  });

  useEffect(() => {
    const index = locations.findIndex(
      (item) => item.path === location.pathname
    );

    if (index >= 0) {
      setSelected(index);
    }
  }, [location.pathname]);

  return (
    <div className="relative group w-fit">
      <button
        type="button"
        className="
          flex items-center justify-center gap-2
          px-5 py-3
          rounded-md
          bg-[#4bb58f]
          text-white
          font-semibold
          shadow-sm
          hover:bg-[#389b77]
          transition-all duration-300
        "
      >
        <IoLocationOutline className="text-xl" />

        <span>{locations[selected].name}</span>

        <FaAngleDown className="text-sm transition-transform duration-300" />
      </button>

      <div
        className="
          absolute top-full right-0 pt-3 w-[220px] z-50
          invisible opacity-0 -translate-y-4
          group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
          transition-all duration-500 ease-in-out
        "
      >
        <ul className="bg-white shadow-xl border border-gray-100 rounded-xl p-3 flex flex-col gap-1">
          {locations.map((item, index) => (
            <li key={item.path}>
              <p
                onClick={() => setSelected(index)}
                className={`
                  flex items-center gap-3 p-3 rounded-lg
                  transition-all duration-300
                  ${
                    selected === index
                      ? "bg-[#4bb58f]/10 text-[#4bb58f]"
                      : "text-gray-500 hover:bg-[#4bb58f]/10 hover:text-[#4bb58f]"
                  }
                `}
              >
                <span className="relative flex items-center justify-center">
                  <IoLocationOutline className="text-xl" />

                  <FaPlus className="absolute text-[8px] bg-white rounded-full -top-1 -right-1" />
                </span>

                <span>{item.name}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
