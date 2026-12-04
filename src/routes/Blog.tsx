import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowRight,
  FaCalendarDays,
  FaUser,
  FaTag,
  FaEnvelope,
  FaArrowLeft,
} from "react-icons/fa6";

import Blog1 from "../assets/images/1.jpg";
import Blog2 from "../assets/images/2 (1).jpg";
import Blog3 from "../assets/images/3 (1).jpg";
import Blog4 from "../assets/images/5.jpg";
import Blog5 from "../assets/images/6.jpg";

const responsivePadding = "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

type Article = {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string[];
  image: string;
  category: string;
  date: string;
  author: string;
};

const articles: Article[] = [
  {
    id: 1,
    slug: "healthy-fruits",
    title: "The Benefits of Eating Fresh Fruits Every Day",
    description:
      "Discover how fresh fruits can become an important part of your daily routine and help you enjoy a variety of natural flavors.",
    content: [
      "Fresh fruits are a delicious way to add variety and natural flavors to your everyday meals. With so many different options available, you can enjoy something new throughout the year.",
      "Try including different fruits in your breakfast, snacks, or desserts. Apples, bananas, oranges, berries and many other fruits can make everyday meals more enjoyable.",
      "When shopping for fruits, look for fresh options and store them according to their needs. Some fruits are best kept in the refrigerator, while others can be stored at room temperature.",
    ],
    image: Blog1,
    category: "Healthy Food",
    date: "December 01, 2026",
    author: "Grabit Team",
  },
  {
    id: 2,
    slug: "keep-vegetables-fresh",
    title: "Simple Ways to Keep Your Vegetables Fresh",
    description:
      "Learn some useful everyday tips to organize and store your vegetables while keeping your kitchen organized.",
    content: [
      "Keeping vegetables organized can make your kitchen easier to manage and help you enjoy your groceries for longer.",
      "Separate vegetables according to their storage needs. Some vegetables prefer a cool refrigerator, while others are better stored in a dry and well-ventilated place.",
      "Check your vegetables regularly, remove damaged pieces, and organize your refrigerator so everything is easy to find.",
    ],
    image: Blog2,
    category: "Tips & Tricks",
    date: "November 28, 2026",
    author: "Grabit Team",
  },
  {
    id: 3,
    slug: "balanced-shopping-list",
    title: "How to Build a Balanced Shopping List",
    description:
      "A well-organized shopping list can make your grocery shopping easier. Here are some simple ideas to get started.",
    content: [
      "A shopping list is a simple way to organize your grocery needs before visiting the store or shopping online.",
      "Start by checking what you already have at home. Then organize your list into sections such as fruits, vegetables, snacks and everyday essentials.",
      "Planning your shopping in advance can make the experience easier and help you focus on the products you actually need.",
    ],
    image: Blog3,
    category: "Shopping",
    date: "November 25, 2026",
    author: "Grabit Team",
  },
  {
    id: 4,
    slug: "healthy-snacks",
    title: "Discover the Joy of Healthy Snacks",
    description:
      "Explore different snack ideas and discover delicious options to add variety to your everyday meals.",
    content: [
      "Snacks can be a fun part of your day. Choosing from a variety of fresh and delicious ingredients gives you plenty of options.",
      "Fresh fruits, nuts and other everyday ingredients can be combined in different ways to create enjoyable snack ideas.",
      "Try different combinations and discover the flavors you enjoy most.",
    ],
    image: Blog4,
    category: "Healthy Food",
    date: "November 20, 2026",
    author: "Grabit Team",
  },
  {
    id: 5,
    slug: "easy-grocery-shopping",
    title: "Make Your Daily Grocery Shopping Easier",
    description:
      "Discover how online grocery shopping can help you browse products and organize your shopping experience.",
    content: [
      "Online grocery shopping makes it easier to explore different products from one place.",
      "You can browse categories, compare available options and organize your shopping list before completing your order.",
      "With a little planning, your everyday grocery shopping can become a more organized and convenient experience.",
    ],
    image: Blog5,
    category: "Shopping",
    date: "November 15, 2026",
    author: "Grabit Team",
  },
];

const categoryNames = [
  "All Articles",
  "Healthy Food",
  "Tips & Tricks",
  "Shopping",
];

const blogCategories: Record<string, string> = {
  latest: "All Articles",
  recipes: "Healthy Food",
  health: "Healthy Food",
  nutrition: "Healthy Food",
  lifestyle: "Shopping",
  cooking: "Tips & Tricks",
};

function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gray-400 sm:text-sm">
      <span className="flex items-center gap-2">
        <FaCalendarDays className="text-green" />
        {article.date}
      </span>

      <span className="flex items-center gap-2">
        <FaUser className="text-green" />
        {article.author}
      </span>
    </div>
  );
}

function BlogHero({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#F3F8F5]">
      <div className="absolute -right-24 -top-32 size-80 rounded-full bg-green/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 size-72 rounded-full bg-[#82B440]/10 blur-3xl" />

      <div
        className={`relative mx-auto flex max-w-[1400px] flex-col items-center py-14 text-center sm:py-20 lg:py-24 ${responsivePadding}`}
      >
        <span className="mb-4 rounded-full bg-green/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green">
          Grabit Blog
        </span>

        <h1 className="mb-4 text-2xl font-extrabold tracking-tight text-second min-[375px]:text-3xl sm:text-5xl">
          {title}
        </h1>

        <p className="max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
          {description}
        </p>

        <div className="mt-8 h-1 w-20 rounded-full bg-green" />
      </div>
    </section>
  );
}

function Breadcrumb({ article }: { article?: Article }) {
  return (
    <div className={`${responsivePadding} mx-auto max-w-[1400px] pt-7 sm:pt-8`}>
      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm">
        <Link to="/" className="transition hover:text-green">
          Home
        </Link>

        <FaArrowRight className="text-[9px]" />

        <Link to="/blog" className="transition hover:text-green">
          Blog
        </Link>

        {article && (
          <>
            <FaArrowRight className="text-[9px]" />
            <span className="font-semibold text-green">{article.title}</span>
          </>
        )}
      </div>
    </div>
  );
}

function BlogHome({
  initialCategory = "All Articles",
}: {
  initialCategory?: string;
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const featuredArticle = articles[0];

  const filteredArticles =
    activeCategory === "All Articles"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  const categories = categoryNames.map((name) => ({
    name,
    count:
      name === "All Articles"
        ? articles.length
        : articles.filter((article) => article.category === name).length,
  }));

  return (
    <main className="overflow-hidden bg-white">
      <BlogHero
        title="Our Latest News & Articles"
        description="Explore helpful tips, fresh ideas and useful information about food, shopping and everyday life."
      />

      <Breadcrumb />

      {/* Featured Article */}
      <section
        className={`${responsivePadding} mx-auto max-w-[1400px] py-9 sm:py-14`}
      >
        <div className="mb-7">
          <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-green">
            Featured Article
          </span>

          <h2 className="text-2xl font-extrabold text-second sm:text-3xl">
            Editor's Choice
          </h2>
        </div>

        <article className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm sm:rounded-3xl lg:grid-cols-2">
          <div className="h-56 overflow-hidden min-[501px]:h-72 sm:h-80 lg:h-[420px]">
            <img
              src={featuredArticle.image}
              alt={featuredArticle.title}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-12">
            <span className="mb-4 w-fit rounded-full bg-green/10 px-4 py-2 text-xs font-bold text-green">
              {featuredArticle.category}
            </span>

            <h2 className="mb-4 text-xl font-extrabold leading-tight text-second sm:text-2xl lg:text-3xl">
              {featuredArticle.title}
            </h2>

            <p className="mb-6 text-sm leading-7 text-gray-500 sm:text-base">
              {featuredArticle.description}
            </p>

            <div className="mb-7">
              <ArticleMeta article={featuredArticle} />
            </div>

            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-green px-6 py-3 text-sm font-bold text-white transition hover:bg-second sm:px-7"
            >
              Read Article <FaArrowRight />
            </Link>
          </div>
        </article>
      </section>

      {/* Articles */}
      <section
        id="articles"
        className={`bg-[#F8F8FB] py-12 sm:py-16 ${responsivePadding}`}
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-7 flex flex-col justify-between gap-3 min-[769px]:flex-row min-[769px]:items-end">
            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-green">
                Explore Our Blog
              </span>

              <h2 className="text-2xl font-extrabold text-second sm:text-3xl">
                Latest Articles
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-gray-500">
              Find inspiration and useful information in our latest articles.
            </p>
          </div>

          {/* Category Filters */}
          <div className="mb-8 flex flex-wrap gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                  activeCategory === category.name
                    ? "border-green bg-green text-white shadow-md"
                    : "border-gray-200 bg-white text-second hover:border-green hover:text-green"
                }`}
              >
                {category.name}

                <span
                  className={`flex size-5 items-center justify-center rounded-full text-[10px] ${
                    activeCategory === category.name
                      ? "bg-white/20 text-white"
                      : "bg-green/10 text-green"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <p className="py-12 text-center text-gray-500">No Articles Found</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 min-[501px]:grid-cols-2 min-[768px]:grid-cols-3 min-[1200px]:grid-cols-4 min-[1200px]:gap-5">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group min-w-0 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:rounded-2xl"
                >
                  <Link
                    to={`/blog/${article.slug}`}
                    className="relative block h-48 overflow-hidden min-[501px]:h-52 sm:h-56"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-2 text-[10px] font-bold text-green shadow-sm sm:left-4 sm:top-4 sm:px-4 sm:text-xs">
                      {article.category}
                    </span>
                  </Link>

                  <div className="p-4 sm:p-5">
                    <div className="mb-3 flex items-center gap-2 text-xs text-gray-400">
                      <FaCalendarDays className="text-green" />
                      {article.date}
                    </div>

                    <Link to={`/blog/${article.slug}`}>
                      <h3 className="mb-3 line-clamp-2 min-h-14 text-base font-bold leading-7 text-second transition-colors group-hover:text-green sm:text-lg">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="mb-5 line-clamp-3 text-sm leading-6 text-gray-500">
                      {article.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                      <span className="flex items-center gap-2 text-[11px] text-gray-400 sm:text-xs">
                        <FaUser className="text-green" />
                        {article.author}
                      </span>

                      <Link
                        to={`/blog/${article.slug}`}
                        className="flex items-center gap-2 text-xs font-bold text-green transition hover:text-second sm:text-sm"
                      >
                        Read More
                        <FaArrowRight className="text-[10px]" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section
        className={`${responsivePadding} mx-auto max-w-[1400px] py-12 sm:py-16`}
      >
        <div className="mb-8 text-center">
          <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-green">
            Browse Topics
          </span>

          <h2 className="text-2xl font-extrabold text-second sm:text-3xl">
            Blog Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[501px]:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => {
                setActiveCategory(category.name);
                document.getElementById("articles")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-green/30 hover:shadow-md sm:p-5"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green/10 text-green">
                  <FaTag />
                </span>

                <span className="truncate text-sm font-semibold text-second">
                  {category.name}
                </span>
              </span>

              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-green/10 text-xs font-bold text-green">
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className={`${responsivePadding} pb-12 sm:pb-16`}>
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-second px-5 py-10 text-center text-white sm:rounded-3xl sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 size-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-28 -left-16 size-64 rounded-full bg-green/10 blur-2xl" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-green text-2xl">
              <FaEnvelope />
            </div>

            <h2 className="mb-3 text-xl font-extrabold sm:text-3xl">
              Subscribe To Our Newsletter
            </h2>

            <p className="mb-7 text-sm leading-7 text-gray-300 sm:text-base">
              Stay updated with our latest articles, news and helpful tips.
            </p>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="mx-auto flex max-w-xl flex-col gap-3 min-[550px]:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-full border border-white/20 bg-white px-5 py-3 text-sm text-second outline-none placeholder:text-gray-400 focus:border-green"
              />

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-green px-7 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-second"
              >
                Subscribe <FaArrowRight />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

function BlogDetails({ article }: { article: Article }) {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <BlogHero
        title="Article Details"
        description="Discover more ideas, tips and inspiration from Grabit."
      />

      <Breadcrumb article={article} />

      <section
        className={`${responsivePadding} mx-auto max-w-[1000px] py-9 sm:py-14`}
      >
        <Link
          to="/blog"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-green transition hover:text-second"
        >
          <FaArrowLeft />
          Back To Blog
        </Link>

        <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm sm:rounded-3xl">
          <div className="h-56 overflow-hidden min-[501px]:h-80 sm:h-[420px]">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-5 sm:p-8 md:p-12">
            <span className="mb-5 inline-flex rounded-full bg-green/10 px-4 py-2 text-xs font-bold text-green">
              {article.category}
            </span>

            <h1 className="mb-6 text-2xl font-extrabold leading-tight text-second sm:text-3xl md:text-4xl">
              {article.title}
            </h1>

            <div className="mb-7 border-b border-gray-100 pb-6">
              <ArticleMeta article={article} />
            </div>

            <p className="mb-7 text-base font-medium leading-8 text-gray-600">
              {article.description}
            </p>

            <div className="space-y-6">
              {article.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-8 text-gray-500 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-gray-100 pt-7">
              <Link
                to="/blog"
                className="inline-flex items-center gap-3 rounded-full bg-green px-7 py-3 text-sm font-bold text-white transition hover:bg-second"
              >
                More Articles
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

function BlogNotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-3 text-3xl font-extrabold text-second">
        Article Not Found
      </h1>

      <p className="mb-6 text-sm text-gray-500">
        Sorry, this article does not exist.
      </p>

      <Link
        to="/blog"
        className="inline-flex items-center gap-2 rounded-full bg-green px-6 py-3 text-sm font-bold text-white transition hover:bg-second"
      >
        <FaArrowLeft />
        Back To Blog
      </Link>
    </main>
  );
}

export default function Blog() {
  const { section } = useParams();

  const normalizedSection = decodeURIComponent(
    section?.trim().toLowerCase() ?? "",
  );

  // Main Blog Page
  if (!normalizedSection) {
    return <BlogHome />;
  }

  // Individual Article
  const article = articles.find(
    (item) =>
      item.slug.toLowerCase() === normalizedSection ||
      String(item.id) === normalizedSection,
  );

  if (article) {
    return <BlogDetails article={article} />;
  }

  // Blog Categories
  const selectedCategory = blogCategories[normalizedSection];

  if (selectedCategory) {
    return <BlogHome initialCategory={selectedCategory} />;
  }

  return <BlogNotFound />;
}
