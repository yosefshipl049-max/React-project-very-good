
import { useState } from "react";
import { useShop, type ShopProduct } from "../context/ShopContext";

import {
  FaCartShopping,
  FaRepeat,
  FaHeart,
  FaEye,
  FaStar,
  FaXmark,
  FaTag,
} from "react-icons/fa6";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

const getProductRating = (productId: number): number => {
  const ratings = [3, 4, 5, 1, 2];
  return ratings[Math.abs(productId - 1) % ratings.length];
};

export default function Offers() {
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

  // Products with an actual discount
  const offerProducts = products.filter((item) => {
    const price = Number(item.price.replace("$", ""));
    const oldPrice = Number(item.oldPrice.replace("$", ""));

    return (
      Number.isFinite(price) &&
      Number.isFinite(oldPrice) &&
      oldPrice > price
    );
  });

  return (
    <>
      <main className={`w-full py-8 sm:py-10 lg:py-14 ${responsivePadding}`}>
        <div className="mx-auto max-w-[1400px]">
          {/* Heading */}
          <div className="mb-8 text-center sm:mb-10">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-500">
              <FaTag />
              Special Offers
            </div>

            <h1 className="text-2xl font-bold text-second min-[375px]:text-3xl sm:text-4xl">
              Best <span className="text-green">Offers</span>
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              Discover our special offers and enjoy great deals
              on your favorite products.
            </p>
          </div>

          {/* Products */}
          {productsLoading ? (
            <p className="py-10 text-center text-second">
              Loading Offers...
            </p>
          ) : productsError ? (
            <p className="py-10 text-center text-red-500">
              {productsError}
            </p>
          ) : offerProducts.length === 0 ? (
            <div className="py-14 text-center">
              <FaTag className="mx-auto mb-4 text-4xl text-gray-300" />

              <h2 className="text-xl font-bold text-second">
                No Offers Available
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                There are no discounted products at the moment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 min-[768px]:grid-cols-3 min-[1100px]:grid-cols-4 min-[1400px]:grid-cols-5 min-[1400px]:gap-5">
              {offerProducts.map((item) => (
                <div
                  key={item.id}
                  className="group min-w-0 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden min-[480px]:h-44 min-[600px]:h-52 min-[768px]:h-48 min-[1100px]:h-52 min-[1400px]:h-56">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`h-full w-full object-cover transition-all duration-500 ${
                        item.hoverImage ? "group-hover:opacity-0" : ""
                      }`}
                    />

                    {item.hoverImage && (
                      <img
                        src={item.hoverImage}
                        alt={item.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:opacity-100"
                      />
                    )}

                    <span className="absolute right-2 top-2 z-10 rounded bg-red-500 px-2 py-1 text-[10px] font-semibold text-white sm:right-3 sm:top-3 sm:px-3 sm:text-xs">
                      {item.discount || "SALE"}
                    </span>

                    {/* Actions */}
                    <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 flex-row gap-1.5 opacity-100 transition-all duration-300 sm:gap-2 min-[993px]:translate-y-3 min-[993px]:opacity-0 min-[993px]:group-hover:translate-y-0 min-[993px]:group-hover:opacity-100">
                      <button
                        type="button"
                        aria-label="Add to cart"
                        onClick={() => addToCart(item)}
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
                      >
                        <FaCartShopping />
                      </button>

                      <button
                        type="button"
                        aria-label="Compare product"
                        onClick={() => toggleCompare(item)}
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
                      >
                        <FaRepeat />
                      </button>

                      <button
                        type="button"
                        aria-label="Add to favorites"
                        onClick={() => toggleWishlist(item)}
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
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
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:size-9"
                      >
                        <FaEye />
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-3 sm:p-4">
                    <p className="mb-2 text-xs text-green sm:text-sm">
                      {item.type}
                    </p>

                    <h3 className="mb-3 min-h-10 line-clamp-2 text-base font-bold text-second sm:text-lg">
                      {item.title}
                    </h3>

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-gray-500 sm:text-sm">
                        {item.weight}
                      </span>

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
        </div>
      </main>

      {/* Quick View */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto max-h-[calc(100dvh-24px)] w-full max-w-4xl overflow-y-auto rounded-xl bg-white shadow-2xl sm:max-h-[calc(100dvh-40px)]"
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-second shadow-md transition hover:bg-green hover:text-white sm:right-4 sm:top-4 sm:size-9"
            >
              <FaXmark />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-56 min-[480px]:h-72 md:h-[450px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-4 sm:p-6 md:p-10">
                <p className="mb-3 text-sm text-green">
                  {selectedProduct.type}
                </p>

                <h2 className="mb-4 text-xl font-bold text-second sm:text-2xl md:text-3xl">
                  {selectedProduct.title}
                </h2>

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
