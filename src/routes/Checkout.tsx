import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { FaLock, FaShoppingBag } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

export default function Checkout() {
  const { cartItems } = useShop();

  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [message, setMessage] = useState("");

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(String(item.price).replace(/[$,]/g, "")) * item.quantity,
    0,
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("واجهة تأكيد الطلب جاهزة. يتبقى ربطها بنظام حفظ الطلبات.");
  };

  if (cartItems.length === 0) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <FaShoppingBag className="text-5xl text-gray-300 mb-5" />

        <h2 className="text-2xl font-bold text-[#4B5966] mb-3">
          Your Cart Is Empty
        </h2>

        <p className="text-gray-500 mb-6">
          Add some products to your cart before checkout.
        </p>

        <Link
          to="/"
          className="bg-[#5CAF90] text-white px-7 py-3 rounded-lg hover:bg-[#4a9d7e] transition"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full py-10 sm:py-12 lg:py-16">
      <div className="px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]">
        {/* Page Heading */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#4B5966]">
            Checkout
          </h1>

          <p className="text-sm sm:text-base text-gray-500 mt-2">
            Complete your order by providing your details below.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-10 items-start"
        >
          {/* Customer Information */}
          <div className="flex flex-col gap-7">
            {/* Contact Information */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#4B5966] mb-6">
                Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#4B5966]">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="First name"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#4B5966]">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Last name"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#4B5966]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="example@email.com"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#4B5966]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Your phone number"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#4B5966] mb-6">
                Shipping Address
              </h2>

              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#4B5966]">
                    Street Address
                  </label>
                  <input
                    type="text"
                    placeholder="House number and street name"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#4B5966]">
                      City
                    </label>
                    <input
                      type="text"
                      placeholder="City"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#4B5966]">
                      State / Governorate
                    </label>
                    <input
                      type="text"
                      placeholder="Governorate"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#4B5966]">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Notes about your order..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#4B5966] mb-6">
                Payment Method
              </h2>

              <label className="flex items-center gap-3 border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-[#5CAF90] transition">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-[#5CAF90] w-4 h-4"
                />

                <div>
                  <p className="font-semibold text-[#4B5966]">
                    Cash on Delivery
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 lg:sticky lg:top-6">
            <h2 className="text-lg sm:text-xl font-bold text-[#4B5966] mb-6">
              Order Summary
            </h2>

            <div className="flex flex-col gap-5 max-h-[400px] overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 sm:gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm sm:text-base text-[#4B5966] truncate">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Quantity: {item.quantity}
                    </p>

                    <p className="text-sm font-semibold text-[#5CAF90] mt-1">
                      $
                      {(
                        Number(String(item.price).replace(/[$,]/g, "")) *
                        item.quantity
                      ).toFixed(2)}{" "}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 mt-6 pt-5 flex flex-col gap-4">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold text-[#4B5966]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-gray-500">Calculated later</span>
              </div>

              <div className="border-t border-gray-200 pt-4 flex justify-between gap-3">
                <span className="font-bold text-[#4B5966]">Total</span>
                <span className="text-xl font-bold text-[#5CAF90]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <p className="text-xs text-gray-400">
                Total does not include shipping fees.
              </p>

              <button
                type="submit"
                className="w-full bg-[#5CAF90] text-white font-semibold py-3.5 rounded-lg hover:bg-[#4a9d7e] transition cursor-pointer"
              >
                Place Order
              </button>

              {message && (
                <p className="text-sm text-center text-[#4B5966] bg-gray-50 p-3 rounded-lg">
                  {message}
                </p>
              )}

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <FaLock />
                <span>Secure Checkout</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
