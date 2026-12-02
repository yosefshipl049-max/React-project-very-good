
import { Link } from "react-router-dom";
import {
  FaRepeat,
  FaTrashCan,
  FaCartShopping,
} from "react-icons/fa6";

import { useShop } from "../context/ShopContext";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

export default function Compare() {
  const { compareItems, toggleCompare, addToCart } = useShop();

  return (
    <section className={`${responsivePadding} py-8 sm:py-10 lg:py-12`}>
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-second">
          Compare Products
        </h1>

        <p className="text-second mt-2 text-sm sm:text-base">
          Compare your favorite products
        </p>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b">
          <h2 className="text-lg sm:text-xl font-bold text-second">
            Compare Items ({compareItems.length})
          </h2>
        </div>

        {compareItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-green/10 text-second">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Old Price</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Weight</th>
                  <th className="p-4">Action</th>
                  <th className="p-4"></th>
                </tr>
              </thead>

              <tbody>
                {compareItems.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-4">
                      <div className="flex items-center gap-3 min-w-48">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-lg shrink-0"
                        />

                        <span className="font-semibold text-second">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-green font-semibold whitespace-nowrap">
                      {item.price}
                    </td>

                    <td className="p-4 text-gray-400 line-through whitespace-nowrap">
                      {item.oldPrice}
                    </td>

                    <td className="p-4 text-second whitespace-nowrap">
                      {item.type}
                    </td>

                    <td className="p-4 text-second whitespace-nowrap">
                      {item.weight}
                    </td>

                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="bg-green text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition cursor-pointer whitespace-nowrap"
                      >
                        <FaCartShopping />
                        Add To Cart
                      </button>
                    </td>

                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => toggleCompare(item)}
                        aria-label="Remove from comparison"
                        className="cursor-pointer text-second hover:text-green transition-colors"
                      >
                        <FaTrashCan />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 sm:py-16 px-4 flex flex-col items-center gap-4 text-center">
            <FaRepeat className="text-5xl text-green" />

            <h3 className="text-lg sm:text-xl font-bold text-second">
              No Products To Compare
            </h3>

            <Link
              to="/products"
              className="bg-green text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
