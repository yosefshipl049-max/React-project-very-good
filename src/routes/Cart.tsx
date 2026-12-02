
import { Link } from "react-router-dom";
import { FaTrashCan, FaMinus, FaPlus } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useShop();

  const subtotal = cartItems.reduce((total, item) => {
    const price = Number(item.price.replace("$", ""));
    return total + price * item.quantity;
  }, 0);

  return (
    <section
      className={`w-full py-8 sm:py-10 lg:py-12 ${responsivePadding}`}
    >
      {/* Page Heading */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold text-second sm:text-3xl">
          Shopping Cart
        </h1>

        <p className="mt-2 text-sm text-second sm:text-base">
          Your shopping cart
        </p>
      </div>

      {/* Cart Layout */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3 lg:gap-8">

        {/* Cart Products */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 lg:col-span-2">
          <div className="border-b p-4 sm:p-5">
            <h2 className="text-lg font-bold text-second sm:text-xl">
              Cart Items ({cartItems.length})
            </h2>
          </div>

          {cartItems.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-green/10 text-second">
                  <tr>
                    <th className="p-3 text-sm sm:p-4">Product</th>
                    <th className="p-3 text-sm sm:p-4">Price</th>
                    <th className="p-3 text-sm sm:p-4">Quantity</th>
                    <th className="p-3 text-sm sm:p-4">Total</th>
                    <th className="p-3 sm:p-4"></th>
                  </tr>
                </thead>

                <tbody>
                  {cartItems.map((item) => {
                    const price = Number(item.price.replace("$", ""));

                    return (
                      <tr key={item.id} className="border-t">
                        {/* Product */}
                        <td className="p-3 sm:p-4">
                          <div className="flex min-w-48 items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="size-14 shrink-0 rounded-lg object-cover sm:size-16"
                            />

                            <span className="font-semibold text-second">
                              {item.title}
                            </span>
                          </div>
                        </td>

                        {/* Price */}
                        <td className="whitespace-nowrap p-3 text-sm text-second sm:p-4">
                          {item.price}
                        </td>

                        {/* Quantity */}
                        <td className="p-3 sm:p-4">
                          <div className="flex w-fit items-center gap-2 sm:gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex size-8 cursor-pointer items-center justify-center rounded border transition-colors hover:text-green"
                            >
                              <FaMinus size={10} />
                            </button>

                            <span className="min-w-5 text-center">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="flex size-8 cursor-pointer items-center justify-center rounded border transition-colors hover:text-green"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>
                        </td>

                        {/* Total */}
                        <td className="whitespace-nowrap p-3 font-bold text-second sm:p-4">
                          ${(price * item.quantity).toFixed(2)}
                        </td>

                        {/* Remove */}
                        <td className="p-3 sm:p-4">
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Remove product"
                            className="cursor-pointer text-second transition-colors hover:text-red-500"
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
            <div className="flex flex-col items-center gap-4 px-4 py-12 text-center sm:py-16">
              <FaShoppingCart className="text-5xl text-green" />

              <h3 className="text-lg font-bold text-second sm:text-xl">
                Your Cart Is Empty
              </h3>

              <Link
                to="/products"
                className="rounded-lg bg-green px-6 py-3 text-sm text-white transition hover:opacity-90 sm:text-base"
              >
                Continue Shopping
              </Link>
            </div>
          )}
        </div>

        {/* Cart Summary */}
        <div className="w-full rounded-xl border border-gray-200 p-4 sm:p-6 lg:sticky lg:top-5">
          <h2 className="mb-5 text-lg font-bold text-second sm:mb-6 sm:text-xl">
            Cart Summary
          </h2>

          <div className="mb-4 flex justify-between gap-3 text-sm text-second sm:text-base">
            <span>Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>

          <div className="mb-4 flex justify-between gap-3 text-sm text-second sm:text-base">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="flex justify-between gap-3 border-t pt-4 text-base font-bold text-second sm:text-lg">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className={`mt-6 block rounded-lg bg-green py-3 text-center text-sm text-white transition hover:opacity-90 sm:text-base ${
              cartItems.length === 0
                ? "pointer-events-none opacity-50"
                : ""
            }`}
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/products"
            className="mt-4 block text-center text-sm text-second transition-colors hover:text-green sm:text-base"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
