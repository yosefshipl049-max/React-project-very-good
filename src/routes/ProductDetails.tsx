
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

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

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
    setActiveTab("Description");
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
      <div className={`${responsivePadding} py-16 sm:py-20 text-center`}>
        <h2 className="text-xl sm:text-2xl font-bold text-second mb-4">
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
    <section
      className={`${responsivePadding} w-full min-w-0 py-8 sm:py-10 lg:py-12`}
    >

      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-400 mb-6 sm:mb-8">
        <Link to="/" className="hover:text-green">
          Home
        </Link>

        <span>/</span>

        <Link to="/products" className="hover:text-green">
          Products
        </Link>

        <span>/</span>

        <span className="text-green break-words">
          {product.title}
        </span>
      </div>

      {/* Product Information */}
      <div className="grid min-w-0 grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-10 lg:gap-12">

        {/* Product Gallery */}
        <div className="min-w-0">
          <div className="h-[280px] min-[480px]:h-[350px] sm:h-[450px] lg:h-[480px] xl:h-[520px] bg-gray-50 border border-gray-100 rounded-lg overflow-hidden">
            <img
              src={selectedImage || product.image}
              alt={product.title}
              className="w-full h-full object-contain p-3 sm:p-5"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 sm:gap-4 mt-3 sm:mt-5 overflow-x-auto pb-2">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedImage(image)}
                className={`w-16 h-16 sm:w-20 sm:h-20 shrink-0 border rounded-md overflow-hidden p-1 cursor-pointer ${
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
        <div className="min-w-0 py-1 sm:py-2">

          <p className="text-green text-sm mb-3">
            {product.type}
          </p>

          <h1 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-second mb-4 break-words">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex flex-wrap items-center gap-2 mb-5 sm:mb-6">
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
            <span className="text-2xl sm:text-3xl font-bold text-second">
              {product.price}
            </span>

            {product.oldPrice && (
              <span className="text-gray-400 text-sm sm:text-base line-through">
                {product.oldPrice}
              </span>
            )}

            {product.discount && (
              <span className="bg-green/10 text-green px-2 py-1 rounded text-xs sm:text-sm font-semibold">
                {product.discount}
              </span>
            )}
          </div>

          {/* SKU and Stock */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-5">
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

            <div className="flex shrink-0 items-center border border-gray-200 rounded-md">
              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center hover:text-green cursor-pointer"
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
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center hover:text-green cursor-pointer"
              >
                <FaPlus size={11} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 min-w-[150px] bg-green text-white px-4 sm:px-8 h-10 rounded-md font-semibold text-xs sm:text-sm hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <FaCartShopping />
              ADD TO CART
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Add to wishlist"
              className="w-10 h-10 shrink-0 border border-gray-200 rounded-md flex items-center justify-center hover:bg-green hover:text-white transition cursor-pointer"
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
              aria-label="Compare product"
              className="w-10 h-10 shrink-0 border border-gray-200 rounded-md flex items-center justify-center hover:bg-green hover:text-white transition cursor-pointer"
            >
              <FaRepeat />
            </button>
          </div>

        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-10 sm:mt-16 min-w-0">

        <div className="flex flex-wrap gap-2 border-b border-gray-200">
          {["Description", "Specifications", "Reviews"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 sm:px-6 py-3 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                activeTab === tab
                  ? "bg-green text-white"
                  : "bg-gray-100 text-second hover:bg-green hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="border border-gray-200 p-4 sm:p-6 md:p-8 text-sm text-gray-500 leading-7">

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
            <div className="space-y-3 break-words">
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
        <div className="mt-10 sm:mt-16 min-w-0">

          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-second">
              Related <span className="text-green">Products</span>
            </h2>

            <p className="text-gray-400 text-xs sm:text-sm mt-2">
              Explore more products from our collection.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">

            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="min-w-0 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                {/* Image */}
                <Link
                  to={`/product/${item.id}`}
                  className="relative overflow-hidden group block h-44 sm:h-56"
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
                      className={`absolute top-3 right-3 text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-1 rounded ${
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
                <div className="p-3 sm:p-4">
                  <p className="text-green text-xs sm:text-sm mb-2">
                    {item.type}
                  </p>

                  <Link
                    to={`/product/${item.id}`}
                    className="text-second font-bold text-sm sm:text-lg mb-3 block hover:text-green transition line-clamp-2"
                  >
                    {item.title}
                  </Link>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-gray-500 text-xs sm:text-sm">
                      {item.weight}
                    </span>

                    <div className="flex gap-1 text-yellow-400 text-[10px] sm:text-xs">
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

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-green font-bold text-sm">
                        {item.price}
                      </span>

                      {item.oldPrice && (
                        <span className="text-gray-400 text-xs line-through">
                          {item.oldPrice}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      aria-label="Add to cart"
                      className="text-second hover:text-green transition cursor-pointer"
                    >
                      <FaCartShopping />
                    </button>
                  </div>

                  <div className="flex gap-4 mt-4 text-gray-400">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      className="hover:text-red-500 transition cursor-pointer"
                      aria-label="Add to wishlist"
                    >
                      <FaHeart />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCompare(item)}
                      className="hover:text-green transition cursor-pointer"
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