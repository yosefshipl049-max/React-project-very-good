
import { useEffect, useState } from "react";
import { useShop, type ShopProduct } from "../context/ShopContext";

import {
  FaCartShopping,
  FaRepeat,
  FaHeart,
  FaEye,
  FaStar,
  FaXmark,
} from "react-icons/fa6";

export default function Deal() {
  const {
    products,
    productsLoading,
    productsError,
    addToCart,
    toggleWishlist,
    toggleCompare,
    wishlistItems,
  } = useShop();

  const [selectedProduct, setSelectedProduct] =
    useState<ShopProduct | null>(null);

  // Countdown deadline
  const [deadline] = useState(() => {
    const savedDeadline = localStorage.getItem("deal-end-time");

    if (savedDeadline) {
      return Number(savedDeadline);
    }

    const newDeadline = Date.now() + 25 * 24 * 60 * 60 * 1000;

    localStorage.setItem("deal-end-time", String(newDeadline));

    return newDeadline;
  });

  const [timeLeft, setTimeLeft] = useState(() =>
    Math.max(0, Math.floor((deadline - Date.now()) / 1000)),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((deadline - Date.now()) / 1000),
      );

      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  // Countdown calculations
  const days = Math.floor(timeLeft / (24 * 60 * 60));
  const hours = Math.floor((timeLeft % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((timeLeft % (60 * 60)) / 60);
  const seconds = timeLeft % 60;

  return (
    <>
      <section className="container mx-auto py-12">
        {/* Heading */}
        <div className="flex justify-between items-start gap-5 mb-8">
          <div>
            <p className="text-3xl font-bold text-second">
              Day Of The <span className="text-green">Deal</span>
            </p>

            <p className="text-gray-500 mt-2">
              Don't wait. The time will never be just right.
            </p>
          </div>

          {/* Countdown */}
          <div className="flex justify-end">
            <div className="flex items-center gap-3 bg-green/10 text-green font-semibold px-5 py-3 rounded-lg">
              <div className="flex flex-col items-center">
                <span className="text-xl tabular-nums">{days}</span>
                <span className="text-xs">Days</span>
              </div>

              <span>:</span>

              <div className="flex flex-col items-center">
                <span className="text-xl tabular-nums">
                  {String(hours).padStart(2, "0")}
                </span>
                <span className="text-xs">Hours</span>
              </div>

              <span>:</span>

              <div className="flex flex-col items-center">
                <span className="text-xl tabular-nums">
                  {String(minutes).padStart(2, "0")}
                </span>
                <span className="text-xs">Minutes</span>
              </div>

              <span>:</span>

              <div className="flex flex-col items-center">
                <span className="text-xl tabular-nums">
                  {String(seconds).padStart(2, "0")}
                </span>
                <span className="text-xs">Seconds</span>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        {productsLoading ? (
          <p className="text-center text-second py-10">
            Loading Products...
          </p>
        ) : productsError ? (
          <p className="text-center text-red-500 py-10">
            {productsError}
          </p>
        ) : products.length === 0 ? (
          <p className="text-center text-second py-10">
            No Products Found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div className="relative overflow-hidden group h-56 cursor-pointer">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      item.hoverImage ? "group-hover:opacity-0" : ""
                    }`}
                  />

                  {item.hoverImage && (
                    <img
                      src={item.hoverImage}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-500"
                    />
                  )}

                  {/* Status */}
                  {item.status && (
                    <span
                      className={`absolute top-3 right-3 z-10 text-white text-xs font-semibold px-3 py-1 rounded ${
                        item.status === "SALE"
                          ? "bg-red-500"
                          : "bg-blue-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  )}

                  {/* Icons */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-row gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
                    <button
                      type="button"
                      aria-label="Add to cart"
                      onClick={() => addToCart(item)}
                      className="bg-white text-second w-8 h-8 rounded-full shadow-md flex items-center justify-center hover:bg-green hover:text-white transition cursor-pointer"
                    >
                      <FaCartShopping />
                    </button>

                    <button
                      type="button"
                      aria-label="Compare product"
                      onClick={() => toggleCompare(item)}
                      className="bg-white text-second w-8 h-8 rounded-full shadow-md flex items-center justify-center hover:bg-green hover:text-white transition cursor-pointer"
                    >
                      <FaRepeat />
                    </button>

                    <button
                      type="button"
                      aria-label="Add to favorites"
                      onClick={() => toggleWishlist(item)}
                      className="bg-white text-second w-8 h-8 rounded-full shadow-md flex items-center justify-center hover:bg-green hover:text-white transition cursor-pointer"
                    >
                      <FaHeart
                        className={
                          wishlistItems.some(
                            (product) => product.id === item.id,
                          )
                            ? "text-red-500"
                            : ""
                        }
                      />
                    </button>

                    <button
                      type="button"
                      aria-label="View product"
                      onClick={() => setSelectedProduct(item)}
                      className="bg-white text-second w-8 h-8 rounded-full shadow-md flex items-center justify-center hover:bg-green hover:text-white transition cursor-pointer"
                    >
                      <FaEye />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4">
                  <p className="text-green text-sm mb-2">
                    {item.type}
                  </p>

                  <h3 className="text-second font-bold text-lg mb-3">
                    {item.title}
                  </h3>

                  {/* Weight and Stars */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 text-sm">
                      {item.weight}
                    </span>

                    <div className="flex items-center gap-1 text-sm">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={
                            star <= 4
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {/* Price and Discount */}
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <div className="flex items-center gap-2">
                      <span className="text-green font-bold">
                        {item.price}
                      </span>

                      <span className="text-gray-400 text-sm line-through">
                        {item.oldPrice}
                      </span>
                    </div>

                    <span className="bg-red-50 text-red-500 text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-second hover:bg-green hover:text-white transition cursor-pointer"
            >
              <FaXmark />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Product Image */}
              <div className="h-72 md:h-[450px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Information */}
              <div className="p-6 md:p-10 flex flex-col justify-center">
                <p className="text-green text-sm mb-3">
                  {selectedProduct.type}
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-second mb-4">
                  {selectedProduct.title}
                </h2>

                <div className="flex items-center gap-1 mb-5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={
                        star <= 4
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>

                <p className="text-gray-500 mb-5">
                  Weight: {selectedProduct.weight}
                </p>

                <div className="flex items-center gap-3 mb-5">
                  <span className="text-green text-2xl font-bold">
                    {selectedProduct.price}
                  </span>

                  <span className="text-gray-400 line-through">
                    {selectedProduct.oldPrice}
                  </span>
                </div>

                <p className="text-red-500 font-semibold mb-8">
                  Discount: {selectedProduct.discount}
                </p>

                <button
                  type="button"
                  onClick={() => addToCart(selectedProduct)}
                  className="w-full bg-green text-white py-3 rounded-lg font-semibold hover:opacity-90 transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <FaCartShopping />
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
