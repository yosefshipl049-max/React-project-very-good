
import { Link } from "react-router-dom";
import { FaTrashCan, FaMinus, FaPlus } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useShop();

  const subtotal = cartItems.reduce((total, item) => {
    const price = Number(item.price.replace("$", ""));
    return total + price * item.quantity;
  }, 0);

  return (
    <section className="px-25 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-second">
          Shopping Cart
        </h1>

        <p className="text-second mt-2">
          Your shopping cart
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 items-start">

        {/* Cart Products */}
        <div className="col-span-2 border rounded-xl overflow-hidden">
          <div className="p-5 border-b">
            <h2 className="text-xl font-bold text-second">
              Cart Items ({cartItems.length})
            </h2>
          </div>

          {cartItems.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-green/10 text-second">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Total</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>

                <tbody>
                  {cartItems.map((item) => {
                    const price = Number(item.price.replace("$", ""));

                    return (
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

                        <td className="p-4 text-second">
                          {item.price}
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="cursor-pointer border rounded p-2 hover:text-green"
                            >
                              <FaMinus size={10} />
                            </button>

                            <span>{item.quantity}</span>

                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="cursor-pointer border rounded p-2 hover:text-green"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>
                        </td>

                        <td className="p-4 font-bold text-second">
                          ${(price * item.quantity).toFixed(2)}
                        </td>

                        <td className="p-4">
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="cursor-pointer text-second hover:text-green transition-colors"
                          >
                            <FaTrashCan />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 flex flex-col items-center gap-4">
              <FaShoppingCart className="text-5xl text-green" />

              <h3 className="text-xl font-bold text-second">
                Your Cart Is Empty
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

        {/* Cart Summary */}
        <div className="border rounded-xl p-6">
          <h2 className="text-xl font-bold text-second mb-6">
            Cart Summary
          </h2>

          <div className="flex justify-between mb-4 text-second">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-4 text-second">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="border-t pt-4 flex justify-between font-bold text-second text-lg">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className={`block text-center bg-green text-white py-3 rounded-lg mt-6 transition hover:opacity-90 ${
              cartItems.length === 0
                ? "pointer-events-none opacity-50"
                : ""
            }`}
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/products"
            className="block text-center text-second mt-4 hover:text-green transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
