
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
      <section className="px-25 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-second">
            My Wishlist
          </h1>

          <p className="text-second mt-2">
            Your favorite products
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8 items-start">
          {/* Wishlist Table */}
          <div className="col-span-2 border rounded-xl overflow-hidden">
            <div className="p-5 border-b">
              <h2 className="text-xl font-bold text-second">
                Wishlist Items ({wishlistItems.length})
              </h2>
            </div>

            {wishlistItems.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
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
                              className="w-16 h-16 object-cover rounded-lg"
                            />

                            <span className="font-semibold text-second">
                              {item.title}
                            </span>
                          </div>
                        </td>

                        <td className="p-4 text-second font-semibold">
                          {item.price}
                        </td>

                        <td className="p-4">
                          <span className="text-green text-sm">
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
              <div className="py-16 flex flex-col items-center gap-4">
                <FaHeart className="text-5xl text-green" />

                <h3 className="text-xl font-bold text-second">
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
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold text-second mb-6">
              Wishlist Summary
            </h2>

            <div className="flex justify-between mb-4 text-second">
              <span>Total Products</span>
              <span>{wishlistItems.length}</span>
            </div>

            <div className="border-t pt-4 flex justify-between font-bold text-second text-lg">
              <span>Wishlist</span>
              <span>{wishlistItems.length} Items</span>
            </div>

            <Link
              to="/products"
              className="block text-center bg-green text-white py-3 rounded-lg mt-6 transition hover:opacity-90"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      {/* Deal Products */}
      <section className="container mx-auto py-12 px-25">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-second">
            You May Also <span className="text-green">Like</span>
          </h2>

          <p className="text-gray-500 mt-2">
            Discover more products for you
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {DealProducts.map((item) => (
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
              <div className="p-4">
                <p className="text-green text-sm mb-2">
                  {item.type}
                </p>

                <h3 className="text-second font-bold text-lg mb-3">
                  {item.title}
                </h3>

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
