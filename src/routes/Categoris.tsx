
import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useShop, type ShopProduct } from "../context/ShopContext";

import {
  FaCartShopping,
  FaHeart,
  FaScaleBalanced,
  FaMagnifyingGlass,
  FaSliders,
  FaXmark,
} from "react-icons/fa6";

const formatCategory = (value: string) =>
  value
    .split(/[-_ ]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

const getPrice = (price: string) =>
  Number(price.replace(/[^0-9.]/g, "")) || 0;

export default function Categoris() {
  const { category } = useParams();
  const navigate = useNavigate();

  const {
    products,
    productsLoading,
    productsError,
    addToCart,
    toggleWishlist,
    toggleCompare,
    wishlistItems,
    compareItems,
  } = useShop();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [selectedWeight, setSelectedWeight] = useState("all");
  const [mobileFilters, setMobileFilters] = useState(false);

  const categories = useMemo(() => {
    const values = products
      .map((product) => product.category?.trim())
      .filter((value): value is string => Boolean(value));

    return [...new Set(values)].sort();
  }, [products]);

  const weights = useMemo(() => {
    return [
      ...new Set(
        products
          .map((product) => product.weight?.trim())
          .filter((value): value is string => Boolean(value)),
      ),
    ];
  }, [products]);

  const selectedCategory = category
    ? decodeURIComponent(category).replace(/-/g, " ").toLowerCase()
    : "";

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(
        (product) =>
          product.category?.trim().toLowerCase() === selectedCategory,
      );
    }

    if (selectedWeight !== "all") {
      result = result.filter(
        (product) => product.weight === selectedWeight,
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (sort === "low") {
      result.sort((a, b) => getPrice(a.price) - getPrice(b.price));
    }

    if (sort === "high") {
      result.sort((a, b) => getPrice(b.price) - getPrice(a.price));
    }

    if (sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, selectedCategory, selectedWeight, search, sort]);

  const changeCategory = (value: string) => {
    setSelectedWeight("all");

    if (!value) {
      navigate("/categoris");
      return;
    }

    navigate(
      `/categoris/${value.toLowerCase().replace(/\s+/g, "-")}`,
    );
  };

  const ProductCard = ({ item }: { item: ShopProduct }) => {
    const isWishlisted = wishlistItems.some(
      (product) => product.id === item.id,
    );

    const isCompared = compareItems.some(
      (product) => product.id === item.id,
    );

    return (
      <div className="group min-w-0 overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="relative flex h-48 items-center justify-center overflow-hidden bg-[#F8F8FB] p-4 sm:h-56">
          {item.status && (
            <span className="absolute left-3 top-3 z-10 rounded-md bg-[#5CAF90] px-3 py-1 text-xs font-semibold text-white">
              {item.status}
            </span>
          )}

          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-0"
          />

          {item.hoverImage && (
            <img
              src={item.hoverImage}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-contain p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}

          <div className="absolute bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={() => addToCart(item)}
              title="Add to cart"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#5CAF90] shadow transition-colors hover:bg-[#5CAF90] hover:text-white"
            >
              <FaCartShopping />
            </button>

            <button
              onClick={() => toggleWishlist(item)}
              title="Wishlist"
              className={`flex h-9 w-9 items-center justify-center rounded-full bg-white shadow transition-colors hover:bg-[#5CAF90] hover:text-white ${
                isWishlisted ? "text-red-500" : "text-[#5CAF90]"
              }`}
            >
              <FaHeart />
            </button>

            <button
              onClick={() => toggleCompare(item)}
              title="Compare"
              className={`flex h-9 w-9 items-center justify-center rounded-full bg-white shadow transition-colors hover:bg-[#5CAF90] hover:text-white ${
                isCompared ? "text-red-500" : "text-[#5CAF90]"
              }`}
            >
              <FaScaleBalanced />
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-4">
          <p className="mb-1 text-xs text-gray-400">
            {item.category || item.type}
          </p>

          <h3 className="truncate font-semibold text-[#4B5966]">
            {item.title}
          </h3>

          <p className="mt-1 text-xs text-gray-400">{item.weight}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#5CAF90]">{item.price}</span>

            {item.oldPrice && item.oldPrice !== "$0.00" && (
              <span className="text-xs text-gray-400 line-through">
                {item.oldPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (productsLoading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-[#5CAF90]">Loading categories...</p>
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

  return (
    <section className="w-full px-2 py-8 sm:px-3 md:px-4 lg:px-25">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#5CAF90]">
          Our Categories
        </p>

        <h1 className="text-2xl font-bold text-[#4B5966] sm:text-3xl">
          {category ? formatCategory(category) : "All Categories"}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Explore our products and find your favorites.
        </p>
      </div>

      <div className="mb-5 flex items-center justify-between lg:hidden">
        <p className="text-sm font-semibold text-[#4B5966]">
          {filteredProducts.length} Products
        </p>

        <button
          onClick={() => setMobileFilters(!mobileFilters)}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm"
        >
          <FaSliders />
          Filters
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside
          className={`rounded-xl border border-gray-100 bg-white p-5 ${
            mobileFilters ? "block" : "hidden lg:block"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-[#4B5966]">Categories</h2>

            <button
              onClick={() => changeCategory("")}
              className="text-xs text-[#5CAF90] hover:underline"
            >
              View All
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {categories.map((value) => {
              const active =
                selectedCategory === value.toLowerCase();

              return (
                <button
                  key={value}
                  onClick={() => changeCategory(value)}
                  className={`flex items-center justify-between text-left text-sm transition-colors hover:text-[#5CAF90] ${
                    active
                      ? "font-semibold text-[#5CAF90]"
                      : "text-gray-500"
                  }`}
                >
                  <span>{formatCategory(value)}</span>

                  <span className="text-xs">
                    ({products.filter(
                      (product) => product.category === value,
                    ).length})
                  </span>
                </button>
              );
            })}
          </div>

          <hr className="my-6 border-gray-100" />

          <h2 className="mb-4 font-bold text-[#4B5966]">Weight</h2>

          <div className="flex flex-col gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-500">
              <input
                type="radio"
                name="weight"
                checked={selectedWeight === "all"}
                onChange={() => setSelectedWeight("all")}
                className="accent-[#5CAF90]"
              />
              All Weights
            </label>

            {weights.map((weight) => (
              <label
                key={weight}
                className="flex cursor-pointer items-center gap-2 text-sm text-gray-500"
              >
                <input
                  type="radio"
                  name="weight"
                  checked={selectedWeight === weight}
                  onChange={() => setSelectedWeight(weight)}
                  className="accent-[#5CAF90]"
                />
                {weight}
              </label>
            ))}
          </div>

          <button
            onClick={() => {
              setSelectedWeight("all");
              setSearch("");
              setSort("default");
              changeCategory("");
            }}
            className="mt-6 flex items-center gap-2 text-sm text-red-400 hover:text-red-500"
          >
            <FaXmark />
            Clear Filters
          </button>
        </aside>

        <div className="min-w-0">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-[#5CAF90]"
              />
            </div>

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#5CAF90]"
            >
              <option value="default">Default Sorting</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>

          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-[#4B5966]">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>

            {category && (
              <button
                onClick={() => changeCategory("")}
                className="text-sm text-[#5CAF90] hover:underline"
              >
                Show All Products
              </button>
            )}
          </div>

          {filteredProducts.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-gray-100 bg-white py-20 text-center">
              <p className="font-semibold text-[#4B5966]">
                No Products Found
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Try changing your filters.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
