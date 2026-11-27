
import { Link } from "react-router-dom";
import { FaRepeat, FaTrashCan, FaCartShopping } from "react-icons/fa6";
import { useShop } from "../context/ShopContext";

export default function Compare() {
  const { compareItems, toggleCompare, addToCart } = useShop();

  return (
    <section className="px-25 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-second">
          Compare Products
        </h1>

        <p className="text-second mt-2">
          Compare your favorite products
        </p>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-xl font-bold text-second">
            Compare Items ({compareItems.length})
          </h2>
        </div>

        {compareItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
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
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <span className="font-semibold text-second">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-green font-semibold">
                      {item.price}
                    </td>

                    <td className="p-4 text-gray-400 line-through">
                      {item.oldPrice}
                    </td>

                    <td className="p-4 text-second">{item.type}</td>
                    <td className="p-4 text-second">{item.weight}</td>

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
          <div className="py-16 flex flex-col items-center gap-4">
            <FaRepeat className="text-5xl text-green" />

            <h3 className="text-xl font-bold text-second">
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
