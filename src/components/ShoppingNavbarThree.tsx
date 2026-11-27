
import { Link } from "react-router-dom";
import { TiShoppingBag } from "react-icons/ti";
import { useShop } from "../context/ShopContext";

export default function ShoppingNavbarThree() {
  const { cartItems } = useShop();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <Link to="/cart" className="relative group">
      <div className="flex items-center gap-3 cursor-pointer">
        <TiShoppingBag className="text-2xl text-second group-hover:text-green transition-colors" />

        <div className="text-second text-[14px] flex flex-col">
          <span className="group-hover:text-green transition-colors">
            Cart
          </span>

          <span className="text-black font-bold leading-4">
            {totalItems}-ITEMS
          </span>
        </div>
      </div>
    </Link>
  );
}
