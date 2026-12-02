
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

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

// Different rating for each product
const getProductRating = (productId: number): number => {
  const ratings = [3, 4, 5, 1, 2];

  return ratings[Math.abs(productId - 1) % ratings.length];
};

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

    const newDeadline =
      Date.now() + 25 * 24 * 60 * 60 * 1000;

    localStorage.setItem("deal-end-time", String(newDeadline));

    return newDeadline;
  });

  const [timeLeft, setTimeLeft] = useState(() =>
    Math.max(
      0,
      Math.floor((deadline - Date.now()) / 1000)
    )
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((deadline - Date.now()) / 1000)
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

  const hours = Math.floor(
    (timeLeft % (24 * 60 * 60)) / (60 * 60)
  );

  const minutes = Math.floor(
    (timeLeft % (60 * 60)) / 60
  );

  const seconds = timeLeft % 60;

  return (
    <>
      <section
        className={`w-full py-7 sm:py-9 lg:py-12 ${responsivePadding}`}
      >
        {/* Heading and Countdown */}
        <div
          className="
            mb-6 flex w-full flex-col
            items-center justify-center gap-4
            text-center sm:mb-8

            min-[769px]:flex-row
            min-[769px]:items-center
            min-[769px]:justify-between
            min-[769px]:text-left
          "
        >
          {/* Heading */}
          <div className="w-full min-[769px]:w-auto">
            <h2 className="text-2xl font-bold text-second min-[375px]:text-3xl sm:text-4xl">
              Day Of The <span className="text-green">Deal</span>
            </h2>

            <p className="mt-2 text-xs text-gray-500 min-[375px]:text-sm sm:text-base">
              Don't wait. The time will never be just right.
            </p>
          </div>

          {/* Countdown */}
          <div className="flex w-full justify-center min-[769px]:w-auto min-[769px]:justify-end">
            <div className="flex w-fit max-w-full items-center gap-2 rounded-lg bg-green/10 px-3 py-2 font-semibold text-green sm:gap-3 sm:px-5 sm:py-3">

              {/* Days */}
              <div className="flex min-w-8 flex-col items-center">
                <span className="text-base tabular-nums sm:text-xl">
                  {days}
                </span>

                <span className="text-[9px] sm:text-xs">
                  Days
                </span>
              </div>

              <span>:</span>

              {/* Hours */}
              <div className="flex min-w-8 flex-col items-center">
                <span className="text-base tabular-nums sm:text-xl">
                  {String(hours).padStart(2, "0")}
                </span>

                <span className="text-[9px] sm:text-xs">
                  Hours
                </span>
              </div>

              <span>:</span>

              {/* Minutes */}
              <div className="flex min-w-8 flex-col items-center">
                <span className="text-base tabular-nums sm:text-xl">
                  {String(minutes).padStart(2, "0")}
                </span>

                <span className="text-[9px] sm:text-xs">
                  Minutes
                </span>
              </div>

              <span>:</span>

              {/* Seconds */}
              <div className="flex min-w-8 flex-col items-center">
                <span className="text-base tabular-nums sm:text-xl">
                  {String(seconds).padStart(2, "0")}
                </span>

                <span className="text-[9px] sm:text-xs">
                  Seconds
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Products */}
        {productsLoading ? (
          <p className="py-10 text-center text-second">
            Loading Products...
          </p>
        ) : productsError ? (
          <p className="py-10 text-center text-red-500">
            {productsError}
          </p>
        ) : products.length === 0 ? (
          <p className="py-10 text-center text-second">
            No Products Found
          </p>
        ) : (
          <div
            className="
              grid grid-cols-1 gap-4
              min-[501px]:grid-cols-2
              min-[768px]:grid-cols-3
              min-[1200px]:grid-cols-4
              min-[1400px]:grid-cols-5
              min-[1400px]:gap-5
            "
          >
            {products.map((item) => (
              <div
                key={item.id}
                className="min-w-0 cursor-pointer overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
              >
                {/* Image */}
                <div className="group relative h-44 overflow-hidden min-[501px]:h-48 sm:h-52 md:h-56">

                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full object-cover transition-all duration-500 ${
                      item.hoverImage
                        ? "group-hover:opacity-0"
                        : ""
                    }`}
                  />

                  {item.hoverImage && (
                    <img
                      src={item.hoverImage}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:opacity-100"
                    />
                  )}

                  {/* Status */}
                  {item.status && (
                    <span
                      className={`absolute right-2 top-2 z-10 rounded px-2 py-1 text-[10px] font-semibold text-white sm:right-3 sm:top-3 sm:px-3 sm:text-xs ${
                        item.status === "SALE"
                          ? "bg-red-500"
                          : "bg-blue-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  )}

                  {/* Product Actions */}
                  <div
                    className="
                      absolute bottom-3 left-1/2 z-20
                      flex -translate-x-1/2 translate-y-0
                      flex-row gap-1.5 opacity-100
                      transition-all duration-300
                      sm:gap-2
                      min-[993px]:translate-y-3
                      min-[993px]:opacity-0
                      min-[993px]:group-hover:translate-y-0
                      min-[993px]:group-hover:opacity-100
                    "
                  >
                    {/* Cart */}
                    <button
                      type="button"
                      aria-label="Add to cart"
                      onClick={() => addToCart(item)}
                      className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
                    >
                      <FaCartShopping />
                    </button>

                    {/* Compare */}
                    <button
                      type="button"
                      aria-label="Compare product"
                      onClick={() => toggleCompare(item)}
                      className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
                    >
                      <FaRepeat />
                    </button>

                    {/* Wishlist */}
                    <button
                      type="button"
                      aria-label="Add to favorites"
                      onClick={() => toggleWishlist(item)}
                      className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
                    >
                      <FaHeart
                        className={
                          wishlistItems.some(
                            (product) => product.id === item.id
                          )
                            ? "text-red-500"
                            : ""
                        }
                      />
                    </button>

                    {/* Eye - Quick View */}
                    <button
                      type="button"
                      aria-label="View product"
                      onClick={() => setSelectedProduct(item)}
                      className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
                    >
                      <FaEye />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-3 sm:p-4">

                  <p className="mb-2 text-xs text-green sm:text-sm">
                    {item.type}
                  </p>

                  <h3 className="mb-3 min-h-10 line-clamp-2 text-base font-bold text-second sm:text-lg">
                    {item.title}
                  </h3>

                  {/* Weight and Stars */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

                    <span className="text-xs text-gray-500 sm:text-sm">
                      {item.weight}
                    </span>

                    {/* Different Rating Per Product */}
                    <div className="flex items-center gap-0.5 text-xs sm:gap-1 sm:text-sm">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={
                            star <= getProductRating(item.id)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>

                  </div>

                  {/* Price and Discount */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-green sm:text-base">
                        {item.price}
                      </span>

                      <span className="text-xs text-gray-400 line-through sm:text-sm">
                        {item.oldPrice}
                      </span>
                    </div>

                    <span className="rounded bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-500 sm:text-xs">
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
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto max-h-[calc(100vh-24px)] w-full max-w-4xl overflow-y-auto rounded-xl bg-white shadow-2xl sm:max-h-[calc(100vh-32px)]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:right-4 sm:top-4 sm:size-9"
            >
              <FaXmark />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">

              {/* Product Image */}
              <div className="h-56 min-[501px]:h-72 md:h-[450px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Product Information */}
              <div className="flex flex-col justify-center p-4 sm:p-6 md:p-10">

                <p className="mb-3 text-sm text-green">
                  {selectedProduct.type}
                </p>

                <h2 className="mb-4 text-xl font-bold text-second sm:text-2xl md:text-3xl">
                  {selectedProduct.title}
                </h2>

                {/* Product Rating */}
                <div className="mb-5 flex items-center gap-1 text-sm">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={
                        star <= getProductRating(selectedProduct.id)
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>

                <p className="mb-5 text-sm text-gray-500">
                  Weight: {selectedProduct.weight}
                </p>

                {/* Price */}
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="text-xl font-bold text-green sm:text-2xl">
                    {selectedProduct.price}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    {selectedProduct.oldPrice}
                  </span>
                </div>

                <p className="mb-6 text-sm font-semibold text-red-500 sm:mb-8">
                  Discount: {selectedProduct.discount}
                </p>

                {/* Add To Cart */}
                <button
                  type="button"
                  onClick={() => addToCart(selectedProduct)}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-green py-3 text-sm font-semibold text-white transition hover:opacity-90"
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
