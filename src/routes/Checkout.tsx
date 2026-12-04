
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { FaLock, FaShoppingBag } from "react-icons/fa";
import { useShop } from "../context/ShopContext";
import { supabase } from "../lib/supabase";

type PlaceOrderResponse = {
  success: boolean;
  orderId?: string;
  emailSent?: boolean;
  message?: string;
  error?: string;
};

export default function Checkout() {
  const { cartItems, clearCart } = useShop();

  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(String(item.price).replace(/[$,]/g, "")) * item.quantity,
    0,
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting || cartItems.length === 0) return;

    setMessage("");
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);

      const customer = {
        firstName: String(formData.get("firstName") ?? "").trim(),
        lastName: String(formData.get("lastName") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        streetAddress: String(formData.get("streetAddress") ?? "").trim(),
        city: String(formData.get("city") ?? "").trim(),
        governorate: String(formData.get("governorate") ?? "").trim(),
        notes: String(formData.get("notes") ?? "").trim(),
        paymentMethod,
      };

      const { data, error } =
        await supabase.functions.invoke<PlaceOrderResponse>("place-order", {
          body: {
            ...customer,
            items: cartItems.map((item) => ({
              product_id: item.id,
              quantity: item.quantity,
            })),
          },
        });

      if (error) {
        throw new Error(
          data?.error || error.message || "Could not submit your order.",
        );
      }

      if (!data?.success || !data.orderId) {
        throw new Error(data?.error || "Could not save your order.");
      }

      const cartCleared = await clearCart();

      if (!cartCleared) {
        setMessage(
          `Your order was saved (${data.orderId}), but the cart could not be cleared. Please contact the store before submitting again.`,
        );
        return;
      }

      if (data.emailSent) {
        setMessage(
          `Thank you! Your order was placed successfully. Order ID: ${data.orderId}`,
        );
      } else {
        setMessage(
          `Your order was saved successfully (Order ID: ${data.orderId}), but the email could not be sent. The store may need to check its email settings.`,
        );
      }
    } catch (error) {
      console.error("Checkout error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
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
          <div className="flex flex-col gap-7">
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
                    name="firstName"
                    placeholder="First name"
                    autoComplete="given-name"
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
                    name="lastName"
                    placeholder="Last name"
                    autoComplete="family-name"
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
                    name="email"
                    placeholder="example@email.com"
                    autoComplete="email"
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
                    name="phone"
                    placeholder="Your phone number"
                    autoComplete="tel"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition"
                  />
                </div>
              </div>
            </div>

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
                    name="streetAddress"
                    placeholder="House number and street name"
                    autoComplete="street-address"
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
                      name="city"
                      placeholder="City"
                      autoComplete="address-level2"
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
                      name="governorate"
                      placeholder="Governorate"
                      autoComplete="address-level1"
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
                    name="notes"
                    rows={4}
                    placeholder="Notes about your order..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#5CAF90] transition resize-none"
                  />
                </div>
              </div>
            </div>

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
                      ).toFixed(2)}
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
                disabled={isSubmitting}
                className="w-full bg-[#5CAF90] text-white font-semibold py-3.5 rounded-lg hover:bg-[#4a9d7e] transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </button>

              {message && (
                <p
                  role="status"
                  className="text-sm text-center text-[#4B5966] bg-gray-50 p-3 rounded-lg break-words"
                >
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
