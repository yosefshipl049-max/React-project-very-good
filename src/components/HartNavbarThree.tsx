
import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

export default function HartNavbarThree() {
  const { wishlistItems } = useShop();

  return (
    <Link to="/wishlist" className="group">
      <div className="flex cursor-pointer items-center gap-0 min-[993px]:gap-3">

        <FaRegHeart className="text-lg transition-colors duration-300 group-hover:text-green sm:text-2xl" />

        <div className="hidden flex-col text-[14px] text-second min-[993px]:flex">
          <span className="transition-colors duration-300 group-hover:text-green">
            Wishlist
          </span>

          <span className="font-bold leading-4 text-black">
            {wishlistItems.length}-ITEMS
          </span>
        </div>

      </div>
    </Link>
  );
}
