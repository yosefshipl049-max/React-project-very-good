
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useShop, type ShopProduct } from "../context/ShopContext";

import {
  FaCartShopping,
  FaHeart,
  FaStar,
  FaMinus,
  FaPlus,
} from "react-icons/fa6";

export default function Products() {
  const { filter } = useParams<{ filter?: string }>();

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

  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");

  // Filter products according to the URL
  const filteredProducts = products.filter((product) => {
    const status = (product.status || "").toLowerCase().trim();
    const discount = (product.discount || "").toString().trim();

    switch (filter) {
      case "new":
        return status.includes("new");

      case "featured":
        return status.includes("featured");

      case "best-sellers":
        return (
          status.includes("best seller") ||
          status.includes("bestseller")
        );

      case "on-sale":
        return status.includes("sale") || discount !== "";

      default:
        return true;
    }
  });

  // Reset selected product when the route changes
  useEffect(() => {
    setSelectedProduct(null);
    setSelectedImage("");
    setQuantity(1);
    setActiveTab("Description");
  }, [filter]);

  if (productsLoading) {
    return (
      <p className="text-center py-20 text-second">
        Loading Products...
      </p>
    );
  }

  if (productsError) {
    return (
      <p className="text-center py-20 text-red-500">
        {productsError}
      </p>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-second mb-3">
          No Products Found
        </h2>

        <p className="text-gray-500">
          There are no products in this section yet.
        </p>
      </section>
    );
  }

  const product =
    selectedProduct &&
    filteredProducts.some((item) => item.id === selectedProduct.id)
      ? selectedProduct
      : filteredProducts[0];

  const images = [
    product.image,
    ...(product.hoverImage ? [product.hoverImage] : []),
  ];

  const currentImage = images.includes(selectedImage)
    ? selectedImage
    : product.image;

  const relatedProducts = filteredProducts.filter(
    (item) => item.id !== product.id
  );

  const tabs = [
    "Description",
    "Specifications",
    "Vendor",
    "Reviews",
  ];

  const sectionTitles: Record<string, string> = {
    new: "New Products",
    featured: "Featured Products",
    "best-sellers": "Best Sellers",
    "on-sale": "On Sale Products",
  };

  const sectionTitle = sectionTitles[filter || ""] || "Our Products";

  function selectProduct(item: ShopProduct) {
    setSelectedProduct(item);
    setSelectedImage("");
    setQuantity(1);
    setActiveTab("Description");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <section className="container mx-auto px-4 md:px-10 lg:px-16 py-12">

      {/* Section Heading */}
      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-second">
          {sectionTitle}
        </h2>

        <p className="text-gray-500 mt-2">
          Explore our products and find your favorites.
        </p>
      </div>

      {/* Main Product */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

        {/* Product Images */}
        <div>
          <div className="bg-white border border-gray-100 rounded-lg h-[350px] md:h-[500px] flex items-center justify-center overflow-hidden">
            <img
              src={currentImage}
              alt={product.title}
              className="w-full h-full object-contain p-6"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-4">
            {images.map((image, index) => (
              <button
                key={`${product.id}-${index}`}
                type="button"
                onClick={() => setSelectedImage(image)}
                className={`w-20 h-20 border rounded-lg overflow-hidden ${
                  currentImage === image
                    ? "border-green"
                    : "border-gray-200"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-contain p-2"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          {product.status && (
            <span className="bg-green text-white text-xs px-3 py-1 rounded w-fit mb-4">
              {product.status}
            </span>
          )}

          <p className="text-green text-sm mb-3">
            {product.type}
          </p>

          <h1 className="text-second text-3xl md:text-4xl font-bold mb-5">
            {product.title}
          </h1>

          {/* Rating */}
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

            <span className="text-gray-400 text-sm ml-2">
              (4.0)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4 mb-5">
            <span className="text-green text-3xl font-bold">
              {product.price}
            </span>

            {product.oldPrice && (
              <span className="text-gray-400 text-lg line-through">
                {product.oldPrice}
              </span>
            )}
          </div>

          {product.discount && (
            <p className="text-red-500 mb-5">
              Discount: {product.discount}
            </p>
          )}

          <div className="border-t border-gray-200 my-5" />

          <p className="text-gray-500 mb-3">
            Weight: {product.weight}
          </p>

          <p className="text-gray-500 leading-7 mb-8">
            Discover {product.title} and enjoy a great shopping
            experience with our selected products.
          </p>

          {/* Quantity */}
          <div className="flex flex-wrap items-center gap-4 mb-6">

            <div className="flex items-center border border-gray-200 rounded-lg">

              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                className="w-11 h-11 flex items-center justify-center text-second hover:text-green"
              >
                <FaMinus size={12} />
              </button>

              <span className="w-12 text-center font-semibold text-second">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => prev + 1)
                }
                className="w-11 h-11 flex items-center justify-center text-second hover:text-green"
              >
                <FaPlus size={12} />
              </button>

            </div>

            <button
              type="button"
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(product);
                }
              }}
              className="flex-1 min-w-[180px] bg-green text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <FaCartShopping />
              Add To Cart
            </button>

          </div>

          {/* Wishlist & Compare */}
          <div className="flex gap-5 text-sm">

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition"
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
              Add To Wishlist
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(product)}
              className="text-gray-500 hover:text-green transition"
            >
              Compare
            </button>

          </div>

        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-16 border border-gray-200 rounded-lg">

        <div className="flex flex-wrap border-b border-gray-200">

          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-5 md:px-7 py-4 text-sm font-semibold transition ${
                activeTab === tab
                  ? "text-green border-b-2 border-green"
                  : "text-gray-500 hover:text-green"
              }`}
            >
              {tab}
            </button>
          ))}

        </div>

        <div className="p-6 md:p-8 text-gray-500 leading-8">

          {activeTab === "Description" && (
            <p>
              {product.title} is one of our selected products.
              Explore its details and add it to your shopping cart.
            </p>
          )}

          {activeTab === "Specifications" && (
            <div>
              <p>Product: {product.title}</p>
              <p>Category: {product.type}</p>
              <p>Weight: {product.weight}</p>
              <p>Price: {product.price}</p>
            </div>
          )}

          {activeTab === "Vendor" && (
            <p>
              Available in our online store.
            </p>
          )}

          {activeTab === "Reviews" && (
            <p>
              No reviews available yet.
            </p>
          )}

        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">

          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-second">
              Related <span className="text-green">Products</span>
            </h2>

            <p className="text-gray-500 mt-2">
              You may also like these products.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

            {relatedProducts.map((item) => (
              <RelatedProduct
                key={item.id}
                item={item}
                addToCart={addToCart}
                toggleWishlist={toggleWishlist}
                wishlistItems={wishlistItems}
                onSelect={selectProduct}
              />
            ))}

          </div>
        </div>
      )}

    </section>
  );
}

type RelatedProductProps = {
  item: ShopProduct;
  addToCart: (product: ShopProduct) => void;
  toggleWishlist: (product: ShopProduct) => void;
  wishlistItems: ShopProduct[];
  onSelect: (product: ShopProduct) => void;
};

function RelatedProduct({
  item,
  addToCart,
  toggleWishlist,
  wishlistItems,
  onSelect,
}: RelatedProductProps) {
  const [showHover, setShowHover] = useState(false);

  return (
    <div
      onClick={() => onSelect(item)}
      className="group border border-gray-200 bg-white rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
    >

      {/* Product Image */}
      <div
        className="relative h-44 md:h-52 bg-white"
        onMouseEnter={() => setShowHover(true)}
        onMouseLeave={() => setShowHover(false)}
      >

        <img
          src={
            showHover && item.hoverImage
              ? item.hoverImage
              : item.image
          }
          alt={item.title}
          className="w-full h-full object-contain p-4 transition"
        />

        {item.status && (
          <span className="absolute top-2 right-2 bg-green text-white text-[10px] px-2 py-1">
            {item.status}
          </span>
        )}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition">

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(item);
            }}
            aria-label="Add to cart"
            className="w-9 h-9 bg-white border border-gray-200 flex items-center justify-center hover:bg-green hover:text-white transition"
          >
            <FaCartShopping size={13} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(item);
            }}
            aria-label="Add to wishlist"
            className="w-9 h-9 bg-white border border-gray-200 flex items-center justify-center hover:bg-green hover:text-white transition"
          >
            <FaHeart
              size={13}
              className={
                wishlistItems.some(
                  (product) => product.id === item.id
                )
                  ? "text-red-500"
                  : ""
              }
            />
          </button>

        </div>
      </div>

      {/* Product Details */}
      <div className="p-3 border-t border-gray-100">

        <p className="text-gray-400 text-xs mb-1">
          {item.type}
        </p>

        <h3 className="text-second font-semibold text-sm line-clamp-2 min-h-10">
          {item.title}
        </h3>

        <div className="flex items-center gap-1 my-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              className={
                star <= 4
                  ? "text-yellow-400"
                  : "text-gray-300"
              }
              size={11}
            />
          ))}
        </div>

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

      </div>
    </div>
  );
}
