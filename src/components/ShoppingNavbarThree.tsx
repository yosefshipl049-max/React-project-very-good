
import { Link } from "react-router-dom";
import { TiShoppingBag } from "react-icons/ti";
import { useShop } from "../context/ShopContext";

export default function ShoppingNavbarThree() {
  const { cartItems } = useShop();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <Link to="/cart" className="group">
      <div className="flex cursor-pointer items-center gap-0 min-[993px]:gap-3">

        <TiShoppingBag className="text-lg text-second transition-colors duration-300 group-hover:text-green sm:text-2xl" />

        <div className="hidden flex-col text-[14px] text-second min-[993px]:flex">
          <span className="transition-colors duration-300 group-hover:text-green">
            Cart
          </span>

          <span className="font-bold leading-4 text-black">
            {totalItems}-ITEMS
          </span>
        </div>

      </div>
    </Link>
  );
}
