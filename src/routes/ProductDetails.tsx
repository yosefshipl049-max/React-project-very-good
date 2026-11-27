
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";

import {
  FaCartShopping,
  FaRepeat,
  FaHeart,
  FaStar,
  FaMinus,
  FaPlus,
} from "react-icons/fa6";

export default function ProductDetails() {
  const { id } = useParams();

  const {
    products,
    productsLoading,
    productsError,
    addToCart,
    toggleWishlist,
    toggleCompare,
    wishlistItems,
  } = useShop();

  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");

  const product = products.find(
    (item) => item.id === Number(id)
  );

  useEffect(() => {
    setSelectedImage("");
    setQuantity(1);
  }, [id]);

  if (productsLoading) {
    return (
      <div className="py-20 text-center">
        Loading Product...
      </div>
    );
  }

  if (productsError) {
    return (
      <div className="py-20 text-center text-red-500">
        {productsError}
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-second mb-4">
          Product Not Found
        </h2>

        <Link
          to="/products"
          className="text-green underline"
        >
          Back To Products
        </Link>
      </div>
    );
  }

  const galleryImages = [
    product.image,
    ...(product.hoverImage ? [product.hoverImage] : []),
  ];

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 5);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <section className="container mx-auto px-4 py-10">

      {/* Breadcrumb */}
      <div className="text-sm text-gray-400 mb-8">
        <Link to="/" className="hover:text-green">
          Home
        </Link>

        <span className="mx-2">/</span>

        <Link to="/products" className="hover:text-green">
          Products
        </Link>

        <span className="mx-2">/</span>

        <span className="text-green">
          {product.title}
        </span>
      </div>

      {/* Product Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Product Gallery */}
        <div>
          <div className="h-[400px] md:h-[520px] bg-gray-50 border border-gray-100 rounded-lg overflow-hidden">
            <img
              src={selectedImage || product.image}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 mt-5 overflow-x-auto">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedImage(image)}
                className={`w-20 h-20 shrink-0 border rounded-md overflow-hidden p-1 ${
                  (selectedImage || product.image) === image
                    ? "border-green"
                    : "border-gray-200"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="py-2">

          <p className="text-green text-sm mb-3">
            {product.type}
          </p>

          <h1 className="text-2xl md:text-3xl font-bold text-second mb-4">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex gap-1 text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  className={
                    star <= 4 ? "text-yellow-400" : "text-gray-300"
                  }
                />
              ))}
            </div>

            <span className="text-gray-400 text-xs">
              (4.0)
            </span>
          </div>

          {/* Price */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-2xl font-bold text-second">
              {product.price}
            </span>

            <span className="text-gray-400 line-through">
              {product.oldPrice}
            </span>

            {product.discount && (
              <span className="bg-green/10 text-green px-2 py-1 rounded text-sm font-semibold">
                {product.discount}
              </span>
            )}
          </div>

          {/* SKU and Stock */}
          <div className="flex flex-wrap justify-between gap-4 border-b border-gray-100 pb-5 mb-5">
            <div>
              <p className="text-gray-400 text-xs mb-2">
                SKU
              </p>
              <p className="text-second text-sm font-semibold">
                WH{product.id}
              </p>
            </div>

            <div>
              <p className="text-green text-sm font-semibold">
                IN STOCK
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-7 mb-6">
            Discover {product.title} from our collection.
            Explore the product details and add it to your cart.
          </p>

          {/* Product Information */}
          <div className="space-y-3 text-sm mb-6">
            <p>
              <span className="font-semibold text-second">
                Type:
              </span>{" "}
              <span className="text-gray-500">
                {product.type}
              </span>
            </p>

            <p>
              <span className="font-semibold text-second">
                Weight:
              </span>{" "}
              <span className="text-gray-500">
                {product.weight}
              </span>
            </p>

            <p>
              <span className="font-semibold text-second">
                Status:
              </span>{" "}
              <span className="text-gray-500">
                {product.status || "Available"}
              </span>
            </p>
          </div>

          {/* Quantity */}
          <p className="text-sm font-semibold text-second mb-3">
            QUANTITY
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-6">

            <div className="flex items-center border border-gray-200 rounded-md">
              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                className="w-10 h-10 flex items-center justify-center hover:text-green"
              >
                <FaMinus size={11} />
              </button>

              <span className="w-10 text-center text-sm">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => prev + 1)
                }
                className="w-10 h-10 flex items-center justify-center hover:text-green"
              >
                <FaPlus size={11} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="bg-green text-white px-8 h-10 rounded-md font-semibold text-sm hover:opacity-90 transition flex items-center gap-2"
            >
              <FaCartShopping />
              ADD TO CART
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="w-10 h-10 border border-gray-200 rounded-md flex items-center justify-center hover:bg-green hover:text-white transition"
            >
              <FaHeart
                className={
                  wishlistItems.some(
                    (item) => item.id === product.id
                  )
                    ? "text-red-500"
                    : ""
                }
              />
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(product)}
              className="w-10 h-10 border border-gray-200 rounded-md flex items-center justify-center hover:bg-green hover:text-white transition"
            >
              <FaRepeat />
            </button>
          </div>

        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-16">

        <div className="flex flex-wrap gap-2 border-b border-gray-200">
          {["Description", "Specifications", "Reviews"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-green text-white"
                  : "bg-gray-100 text-second hover:bg-green hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="border border-gray-200 p-6 text-sm text-gray-500 leading-7">
          {activeTab === "Description" && (
            <div>
              <h3 className="text-second font-bold mb-3">
                {product.title}
              </h3>

              <p>
                Explore {product.title} from our product collection.
                You can find its price, weight and other available
                information above.
              </p>
            </div>
          )}

          {activeTab === "Specifications" && (
            <div className="space-y-3">
              <p>Product: {product.title}</p>
              <p>Category: {product.type}</p>
              <p>Weight: {product.weight}</p>
              <p>Status: {product.status || "Available"}</p>
            </div>
          )}

          {activeTab === "Reviews" && (
            <p>
              Customer reviews will be displayed here.
            </p>
          )}
        </div>

      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-second">
              Related <span className="text-green">Products</span>
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Explore more products from our collection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">

            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                {/* Image */}
                <Link
                  to={`/product/${item.id}`}
                  className="relative overflow-hidden group block h-56"
                >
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

                  {item.status && (
                    <span
                      className={`absolute top-3 right-3 text-white text-xs font-semibold px-3 py-1 rounded ${
                        item.status === "SALE"
                          ? "bg-red-500"
                          : "bg-blue-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </Link>

                {/* Details */}
                <div className="p-4">
                  <p className="text-green text-sm mb-2">
                    {item.type}
                  </p>

                  <Link
                    to={`/product/${item.id}`}
                    className="text-second font-bold text-lg mb-3 block hover:text-green transition"
                  >
                    {item.title}
                  </Link>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 text-sm">
                      {item.weight}
                    </span>

                    <div className="flex gap-1 text-yellow-400 text-xs">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={
                            star <= 4 ? "" : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-green font-bold">
                        {item.price}
                      </span>

                      <span className="text-gray-400 text-sm line-through">
                        {item.oldPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="text-second hover:text-green transition"
                      aria-label="Add to cart"
                    >
                      <FaCartShopping />
                    </button>
                  </div>

                  <div className="flex gap-4 mt-4 text-gray-400">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      className="hover:text-red-500 transition"
                      aria-label="Add to wishlist"
                    >
                      <FaHeart />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCompare(item)}
                      className="hover:text-green transition"
                      aria-label="Compare product"
                    >
                      <FaRepeat />
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      )}

    </section>
  );
}
