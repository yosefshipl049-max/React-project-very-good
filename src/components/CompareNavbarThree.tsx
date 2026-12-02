
import { Link } from "react-router-dom";
import { FaRepeat } from "react-icons/fa6";
import { useShop } from "../context/ShopContext";

export default function CompareNavbarThree() {
  const { compareItems } = useShop();

  return (
    <Link to="/compare" className="group">
      <div className="flex cursor-pointer items-center gap-0 min-[993px]:gap-3">

        <FaRepeat className="text-lg text-second transition-colors duration-300 group-hover:text-green sm:text-2xl" />

        <div className="hidden flex-col text-[14px] text-second min-[993px]:flex">
          <span className="transition-colors duration-300 group-hover:text-green">
            Compare
          </span>

          <span className="font-bold leading-4 text-black">
            {compareItems.length}-ITEMS
          </span>
        </div>

      </div>
    </Link>
  );
}
