
import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

import bannerImage from "../assets/images/4 (1).jpg";

// Trending Items
import trending_1 from "../assets/images/10_1.jpg";
import trending_2 from "../assets/images/11_1.jpg";
import trending_3 from "../assets/images/19_1.jpg";
import trending_4 from "../assets/images/25_1.jpg";
import trending_5 from "../assets/images/5_1.jpg";
import trending_6 from "../assets/images/29_1.jpg";

// Top Rated
import rated_1 from "../assets/images/17_1.jpg";
import rated_2 from "../assets/images/2_2.jpg";
import rated_3 from "../assets/images/23_1.jpg";
import rated_4 from "../assets/images/13_1.jpg";
import rated_5 from "../assets/images/12_1.jpg";
import rated_6 from "../assets/images/28_1.jpg";

// Top Selling
import selling_1 from "../assets/images/3_1.jpg";
import selling_2 from "../assets/images/13_1.jpg";
import selling_3 from "../assets/images/5_1.jpg";
import selling_4 from "../assets/images/18_1.jpg";
import selling_5 from "../assets/images/28_1.jpg";
import selling_6 from "../assets/images/7_2.jpg";

import {
  FaCartShopping,
  FaChevronLeft,
  FaChevronRight,
  FaStar,
} from "react-icons/fa6";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

type Product = ReturnType<typeof useShop>["products"][number];

type ProductGroupProps = {
  title: string;
  products: Product[];
  onAddToCart: (product: Product) => void;
  ratingOffset: number;
  imagePages: string[][];
};

function ProductGroup({
  title,
  products,
  onAddToCart,
  ratingOffset,
  imagePages,
}: ProductGroupProps) {
  const [page, setPage] = useState(0);

  const visibleImages = imagePages[page] ?? imagePages[0];

  const nextPage = () => {
    setPage((current) => (current + 1) % imagePages.length);
  };

  const previousPage = () => {
    setPage(
      (current) => (current - 1 + imagePages.length) % imagePages.length,
    );
  };

  const visibleProducts = Array.from({ length: 3 }, (_, index) => {
    if (!products.length) return null;

    const productIndex = (page * 3 + index) % products.length;
    const product = products[productIndex];

    return {
      product,
      image: visibleImages[index],
      rating: [5, 4, 4, 5, 3][(productIndex + ratingOffset) % 5],
    };
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="min-w-0">
      {/* Heading */}
      <div className="mb-5 flex min-h-[42px] items-center justify-between gap-2">
        <h3 className="whitespace-nowrap text-lg font-bold text-[#4B5966] sm:text-xl">
          {title.split(" ")[0]}{" "}
          <span className="text-[#5CAF90]">
            {title.split(" ").slice(1).join(" ")}
          </span>
        </h3>

        {/* Arrows */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={previousPage}
            aria-label={`Previous ${title} products`}
            className="cursor-pointer text-[#4B5966] transition-colors hover:text-[#5CAF90]"
          >
            <FaChevronLeft size={15} />
          </button>

          <button
            type="button"
            onClick={nextPage}
            aria-label={`Next ${title} products`}
            className="cursor-pointer text-[#4B5966] transition-colors hover:text-[#5CAF90]"
          >
            <FaChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Products */}
      <div className="flex flex-col gap-4">
        {visibleProducts.map(({ product, image, rating }) => (
          <div
            key={`${title}-${page}-${product.id}`}
            className="group flex min-h-[138px] min-w-0 items-center gap-3 rounded-md border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:border-[#5CAF90]/40 hover:shadow-md"
          >
            {/* Product Image */}
            <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
              <img
                src={image}
                alt={product.title}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Product Info */}
            <div className="min-w-0 flex-1">
              <h4
                title={product.title}
                className="truncate text-sm font-semibold text-[#4B5966]"
              >
                {product.title}
              </h4>

              <p className="mt-2 truncate text-xs text-gray-400">
                {product.category || product.type}
              </p>

              <div className="mt-2 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar
                    key={index}
                    size={10}
                    className={
                      index < rating ? "text-[#F5B544]" : "text-gray-200"
                    }
                  />
                ))}
              </div>

              {/* Prices */}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-[#4B5966]">
                  {product.price}
                </span>

                {product.oldPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    {product.oldPrice}
                  </span>
                )}
              </div>
            </div>

            {/* Add To Cart */}
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              title="Add to cart"
              aria-label={`Add ${product.title} to cart`}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#5CAF90] text-white transition-all duration-300 hover:bg-[#4B5966]"
            >
              <FaCartShopping size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const { products, productsLoading, productsError, addToCart } = useShop();

  const trendingProducts = products;
  const topRatedProducts = [...products].sort(
    (a, b) => (products.indexOf(b) % 5) - (products.indexOf(a) % 5),
  );
  const topSellingProducts = [...products].reverse();

  return (
    <section className={`w-full py-7 sm:py-9 lg:py-12 ${responsivePadding}`}>
      {/* Main Grid */}
      <div
        className="
          mx-auto grid w-full grid-cols-1 items-start gap-7
          min-[768px]:grid-cols-2
          min-[768px]:gap-x-6 min-[768px]:gap-y-8
          min-[1201px]:grid-cols-4
          min-[1201px]:gap-5
        "
      >
        {/* Banner */}
        <div className="group relative min-w-0 self-stretch overflow-hidden rounded-md">
          <img
            src={bannerImage}
            alt="Our Top Most Products"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/10" />

          <div className="relative z-10 p-6 sm:p-8">
            <h2 className="max-w-[260px] text-2xl font-bold leading-[1.5] text-[#4B5966]">
              Our Top Most Products Check It Now
            </h2>

            <Link
              to="/products"
              className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-md bg-[#5CAF90] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#4B5966]"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Product Groups */}
        {productsLoading ? (
          <div className="flex min-h-[300px] items-center justify-center text-gray-500">
            Loading Products...
          </div>
        ) : productsError ? (
          <div className="flex min-h-[300px] items-center justify-center text-red-500">
            {productsError}
          </div>
        ) : products.length === 0 ? (
          <div className="flex min-h-[300px] items-center justify-center text-gray-500">
            No Products Found
          </div>
        ) : (
          <>
            <ProductGroup
              title="Trending Items"
              products={trendingProducts}
              onAddToCart={addToCart}
              ratingOffset={0}
              imagePages={[
                [trending_1, trending_2, trending_3],
                [trending_4, trending_5, trending_6],
              ]}
            />

            <ProductGroup
              title="Top Rated"
              products={topRatedProducts}
              onAddToCart={addToCart}
              ratingOffset={1}
              imagePages={[
                [rated_1, rated_2, rated_3],
                [rated_4, rated_5, rated_6],
              ]}
            />

            <ProductGroup
              title="Top Selling"
              products={topSellingProducts}
              onAddToCart={addToCart}
              ratingOffset={2}
              imagePages={[
                [selling_1, selling_2, selling_3],
                [selling_4, selling_5, selling_6],
              ]}
            />
          </>
        )}
      </div>
    </section>
  );
}
