
import { Link } from "react-router-dom";
import { FaRepeat } from "react-icons/fa6";
import { useShop } from "../context/ShopContext";

export default function CompareNavbarThree() {
  const { compareItems } = useShop();

  return (
    <Link to="/compare" className="relative group">
      <div className="flex items-center gap-3 cursor-pointer">
        <FaRepeat className="text-2xl text-second group-hover:text-green transition-colors" />

        <div className="text-second flex flex-col text-[14px]">
          <span className="group-hover:text-green transition-colors">
            Compare
          </span>

          <span className="text-black font-bold leading-4">
            {compareItems.length}-ITEMS
          </span>
        </div>
      </div>
    </Link>
  );
}
