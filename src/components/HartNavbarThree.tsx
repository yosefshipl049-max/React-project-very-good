
import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

export default function HartNavbarThree() {
  const { wishlistItems } = useShop();

  return (
    <Link to="/wishlist" className="relative group">
      <div className="flex items-center gap-3 cursor-pointer">
        <FaRegHeart className="text-2xl group-hover:text-green transition-colors" />

        <div className="text-second flex flex-col text-[14px]">
          <span className="group-hover:text-green transition-colors">
            Wishlist
          </span>

          <span className="text-black font-bold leading-4">
            {wishlistItems.length}-ITEMS
          </span>
        </div>
      </div>
    </Link>
  );
}
