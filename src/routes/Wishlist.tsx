
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaTrashCan,
  FaHeart,
  FaCartShopping,
  FaRepeat,
  FaEye,
  FaStar,
  FaXmark,
} from "react-icons/fa6";

import { useShop, type ShopProduct } from "../context/ShopContext";
import DealProducts from "../components/DealProducts";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

export default function Wishlist() {
  const {
    wishlistItems,
    toggleWishlist,
    addToCart,
    toggleCompare,
  } = useShop();

  const [selectedProduct, setSelectedProduct] =
    useState<ShopProduct | null>(null);

  return (
    <>
      {/* Wishlist */}
      <section className={`${responsivePadding} py-8 sm:py-10 lg:py-12`}>
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-second">
            My Wishlist
          </h1>

          <p className="text-second mt-2 text-sm sm:text-base">
            Your favorite products
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8 items-start">
          {/* Wishlist Table */}
          <div className="min-w-0 lg:col-span-2 border rounded-xl overflow-hidden">
            <div className="p-4 sm:p-5 border-b">
              <h2 className="text-lg sm:text-xl font-bold text-second">
                Wishlist Items ({wishlistItems.length})
              </h2>
            </div>

            {wishlistItems.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-green/10 text-second">
                    <tr>
                      <th className="p-4">Product</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Stock Status</th>
                      <th className="p-4">Action</th>
                      <th className="p-4"></th>
                    </tr>
                  </thead>

                  <tbody>
                    {wishlistItems.map((item) => (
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

                        <td className="p-4 text-second font-semibold whitespace-nowrap">
                          {item.price}
                        </td>

                        <td className="p-4">
                          <span className="text-green text-sm whitespace-nowrap">
                            In Stock
                          </span>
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
                            onClick={() => toggleWishlist(item)}
                            aria-label="Remove from wishlist"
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
                <FaHeart className="text-5xl text-green" />

                <h3 className="text-lg sm:text-xl font-bold text-second">
                  Your Wishlist Is Empty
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

          {/* Wishlist Summary */}
          <div className="min-w-0 border rounded-xl p-4 sm:p-6 lg:sticky lg:top-5">
            <h2 className="text-lg sm:text-xl font-bold text-second mb-6">
              Wishlist Summary
            </h2>

            <div className="flex justify-between gap-3 mb-4 text-second">
              <span>Total Products</span>
              <span>{wishlistItems.length}</span>
            </div>

            <div className="border-t pt-4 flex justify-between gap-3 font-bold text-second text-base sm:text-lg">
              <span>Wishlist</span>
              <span>{wishlistItems.length} Items</span>
            </div>

            <Link
              to="/products"
              className="block text-center bg-green text-white py-3 px-3 rounded-lg mt-6 transition hover:opacity-90"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      {/* Deal Products */}
      <section className={`${responsivePadding} py-8 sm:py-10 lg:py-12`}>
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-second">
            You May Also <span className="text-green">Like</span>
          </h2>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Discover more products for you
          </p>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {DealProducts.map((item) => (
            <div
              key={item.id}
              className="min-w-0 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden group h-48 sm:h-56 cursor-pointer">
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
                          (product) => product.id === item.id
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
              <div className="p-3 sm:p-4">
                <p className="text-green text-sm mb-2">
                  {item.type}
                </p>

                <h3 className="text-second font-bold text-base sm:text-lg mb-3 break-words">
                  {item.title}
                </h3>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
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

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
                  <div className="flex items-center gap-2 flex-wrap">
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
      </section>

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-second hover:bg-green hover:text-white transition cursor-pointer"
            >
              <FaXmark />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Product Image */}
              <div className="h-56 sm:h-72 md:h-[450px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Information */}
              <div className="p-5 sm:p-6 md:p-10 flex flex-col justify-center">
                <p className="text-green text-sm mb-3">
                  {selectedProduct.type}
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-second mb-4 break-words">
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

                <div className="flex items-center flex-wrap gap-3 mb-5">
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
