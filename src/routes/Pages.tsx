
import { Link, NavLink, useParams } from "react-router-dom";

import {
  FaArrowRight,
  FaCircleInfo,
  FaTruckFast,
  FaScaleBalanced,
  FaFileContract,
  FaShieldHalved,
  FaEnvelope,
  FaRotateLeft,
  FaCreditCard,
  FaStore,
  FaUsers,
  FaBasketShopping,
  FaLayerGroup,
  FaHeadset,
} from "react-icons/fa6";

import type { IconType } from "react-icons";

type PageData = {
  title: string;
  subtitle: string;
  description: string;
  icon: IconType;
  label: string;
  content: {
    heading: string;
    text: string;
  }[];
};

const pages: Record<string, PageData> = {
  "about-us": {
    title: "About Us",
    subtitle: "Discover the story behind Grabit",
    description:
      "We're here to make your everyday shopping experience easier, better and more enjoyable.",
    icon: FaCircleInfo,
    label: "About",
    content: [
      {
        heading: "Who We Are",
        text: "Grabit is an online grocery store designed to bring everyday shopping closer to you. Explore a variety of products in one convenient place.",
      },
      {
        heading: "Our Mission",
        text: "Our goal is to create a simple and enjoyable shopping experience with an organized store and an easy-to-use website.",
      },
      {
        heading: "Why Choose Grabit?",
        text: "We focus on making it easy to discover products, browse categories and manage your shopping cart.",
      },
    ],
  },

  delivery: {
    title: "Delivery Information",
    subtitle: "Your shopping, made convenient",
    description:
      "Find useful information about the delivery process and your orders.",
    icon: FaTruckFast,
    label: "Delivery",
    content: [
      {
        heading: "Delivery Process",
        text: "After placing your order, you can review its details and follow the available order information.",
      },
      {
        heading: "Delivery Availability",
        text: "Available delivery options depend on your location and will be shown when placing an order.",
      },
      {
        heading: "Need Help?",
        text: "If you have a question about your delivery, contact our support team.",
      },
    ],
  },

  "legal-notice": {
    title: "Legal Notice",
    subtitle: "Important website information",
    description:
      "Information regarding the use of the Grabit website and its content.",
    icon: FaScaleBalanced,
    label: "Legal Notice",
    content: [
      {
        heading: "Website Information",
        text: "This website is intended to provide information about products and online shopping services.",
      },
      {
        heading: "Website Content",
        text: "Product descriptions, images and other website materials are provided for informational and shopping purposes.",
      },
      {
        heading: "Questions",
        text: "For questions regarding website information, please contact us.",
      },
    ],
  },

  "terms-and-conditions": {
    title: "Terms & Conditions",
    subtitle: "A better shopping experience starts here",
    description:
      "Please review these general website terms before using our shopping services.",
    icon: FaFileContract,
    label: "Terms",
    content: [
      {
        heading: "Using Our Website",
        text: "By browsing the website, you agree to use its features responsibly and provide accurate information when using its services.",
      },
      {
        heading: "Products & Prices",
        text: "Product availability, descriptions and prices may change. Please review your order details before confirming your purchase.",
      },
      {
        heading: "Orders",
        text: "Please make sure that your contact and delivery information is correct when placing an order.",
      },
    ],
  },

  "secure-payment": {
    title: "Secure Payment",
    subtitle: "Payment information made simple",
    description:
      "Learn about the payment process and where to find available payment options.",
    icon: FaShieldHalved,
    label: "Security",
    content: [
      {
        heading: "Payment Options",
        text: "Available payment methods will be displayed during the checkout process.",
      },
      {
        heading: "Before Payment",
        text: "Review your cart, delivery details and order total before confirming your purchase.",
      },
      {
        heading: "Payment Questions",
        text: "If you have any questions about payment, please contact our support team.",
      },
    ],
  },

  "contact-us": {
    title: "Contact Us",
    subtitle: "We would love to hear from you",
    description:
      "Have a question or need assistance? Find the right way to get in touch with us.",
    icon: FaEnvelope,
    label: "Contact",
    content: [
      {
        heading: "Customer Support",
        text: "Our support section can help you with questions about shopping, products and orders.",
      },
      {
        heading: "Order Assistance",
        text: "Keep your order information available when asking about a specific purchase.",
      },
      {
        heading: "We're Here to Help",
        text: "Visit our Help page to find more information and assistance.",
      },
    ],
  },

  "return-policy": {
    title: "Return Policy",
    subtitle: "Information about returns",
    description:
      "Learn where to find assistance when you have an issue with a purchased item.",
    icon: FaRotateLeft,
    label: "Returns",
    content: [
      {
        heading: "Before Requesting a Return",
        text: "Keep your order details available so the support team can understand your request.",
      },
      {
        heading: "Product Issues",
        text: "If an item arrives with an issue, contact support and provide the relevant order information.",
      },
      {
        heading: "Need Assistance?",
        text: "Contact our team to ask about the applicable return conditions.",
      },
    ],
  },

  payments: {
    title: "Payment Methods",
    subtitle: "Choose your payment method",
    description:
      "Find information about payment options available when completing your order.",
    icon: FaCreditCard,
    label: "Payments",
    content: [
      {
        heading: "Available Methods",
        text: "Your available payment methods will appear during checkout.",
      },
      {
        heading: "Order Total",
        text: "Always review the final order total before confirming your purchase.",
      },
      {
        heading: "Payment Support",
        text: "If you experience a payment issue, contact customer support.",
      },
    ],
  },

  "become-a-vendor": {
    title: "Become a Vendor",
    subtitle: "Grow your business with Grabit",
    description:
      "Explore the possibility of presenting your products through our store.",
    icon: FaStore,
    label: "Vendor",
    content: [
      {
        heading: "Join Our Store",
        text: "We welcome businesses interested in presenting their products through an online shopping experience.",
      },
      {
        heading: "Product Information",
        text: "Prepare accurate product names, descriptions, images and prices.",
      },
      {
        heading: "Get in Touch",
        text: "Contact us to discuss vendor registration and the next steps.",
      },
    ],
  },

  "affiliate-program": {
    title: "Affiliate Program",
    subtitle: "Be part of our growing community",
    description:
      "Discover information about our affiliate program.",
    icon: FaUsers,
    label: "Affiliate",
    content: [
      {
        heading: "About The Program",
        text: "Our affiliate program information will be available here.",
      },
      {
        heading: "Program Details",
        text: "Eligibility, participation and other program details should be reviewed before joining.",
      },
      {
        heading: "Contact Us",
        text: "Reach out to our team if you have questions about affiliate participation.",
      },
    ],
  },
};

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

const pageLinks = Object.entries(pages).map(([slug, page]) => ({
  slug,
  title: page.title,
  description: page.description,
  icon: page.icon,
}));

const features = [
  {
    title: "Easy Shopping",
    description:
      "Enjoy a simple and convenient way to explore and shop for your favorite products.",
    icon: FaBasketShopping,
  },
  {
    title: "Explore Categories",
    description:
      "Discover different products and browse our store categories with ease.",
    icon: FaLayerGroup,
  },
  {
    title: "Customer Support",
    description:
      "Find useful information and get help whenever you need assistance.",
    icon: FaHeadset,
  },
];

function PagesHome() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#F3F8F5]">
        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-green/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#82B440]/10 blur-3xl" />

        <div
          className={`relative mx-auto flex max-w-[1400px] flex-col items-center py-16 text-center sm:py-20 lg:py-24 ${responsivePadding}`}
        >
          <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-white text-3xl text-green shadow-md">
            <FaLayerGroup />
          </div>

          <span className="mb-3 rounded-full bg-green/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-green">
            Explore Grabit
          </span>

          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-second sm:text-5xl">
            Explore Our Pages
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Everything you need to know about Grabit in one place. Explore our
            information pages, discover our services and find the answers
            you're looking for.
          </p>

          <div className="mt-8 h-1 w-20 rounded-full bg-green" />
        </div>
      </section>

      {/* Breadcrumb */}
      <div className={`${responsivePadding} mx-auto max-w-[1400px] pt-8`}>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="transition hover:text-green">
            Home
          </Link>
          <FaArrowRight className="text-[10px]" />
          <span className="font-semibold text-green">Pages</span>
        </div>
      </div>

      {/* Pages Cards */}
      <section
        className={`mx-auto max-w-[1400px] py-12 sm:py-16 ${responsivePadding}`}
      >
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-green">
              Grabit Information
            </span>

            <h2 className="text-2xl font-extrabold text-second sm:text-3xl">
              Explore All Pages
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-gray-500">
            Browse our pages to learn more about shopping, payments,
            delivery and everything related to Grabit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5">
          {pageLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.slug}
                to={`/pages/${item.slug}`}
                className="group flex min-h-[190px] flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green/30 hover:shadow-lg sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-full bg-green/10 text-2xl text-green transition-all duration-300 group-hover:bg-green group-hover:text-white sm:size-14">
                    <Icon />
                  </div>

                  <span className="flex size-9 items-center justify-center rounded-full bg-gray-50 text-sm text-gray-400 transition-all duration-300 group-hover:bg-green group-hover:text-white">
                    <FaArrowRight />
                  </span>
                </div>

                <h3 className="mb-2 text-base font-bold text-second transition-colors group-hover:text-green sm:text-lg">
                  {item.title}
                </h3>

                <p className="mb-4 flex-1 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-bold text-green">
                  Read More
                  <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Grabit Features */}
      <section className={`bg-[#F8F8FB] py-14 sm:py-16 ${responsivePadding}`}>
        <div className="mx-auto max-w-[1400px]">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-green">
              Why Grabit?
            </span>

            <h2 className="mb-3 text-2xl font-extrabold text-second sm:text-3xl">
              Everything Made Easier
            </h2>

            <p className="text-sm leading-7 text-gray-500 sm:text-base">
              We aim to make your online shopping experience simple,
              organized and convenient.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group flex min-h-[140px] items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green/30 hover:shadow-lg sm:p-6"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green/10 text-2xl text-green transition-all duration-300 group-hover:bg-green group-hover:text-white sm:size-14">
                    <Icon />
                  </div>

                  <div className="min-w-0">
                    <h3 className="mb-2 text-base font-bold text-second">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-6 text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Help Banner */}
      <section className={`${responsivePadding} py-12 sm:py-16`}>
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-second p-7 text-white sm:p-10 lg:p-12">
          <div className="absolute -right-10 -top-16 size-48 rounded-full bg-white/5" />
          <div className="absolute -bottom-20 left-1/3 size-56 rounded-full bg-green/10 blur-2xl" />

          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="mb-2 block text-sm font-semibold text-[#A8D8BD]">
                NEED MORE HELP?
              </span>

              <h2 className="mb-2 text-2xl font-bold sm:text-3xl">
                We're Here For You
              </h2>

              <p className="max-w-lg text-sm leading-7 text-gray-300">
                Have questions or need assistance? Visit our help center
                to find the information you need.
              </p>
            </div>

            <Link
              to="/help"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-green px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-second"
            >
              Get Help <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function Pages() {
  const { section } = useParams();

  // Main Pages landing page
  if (!section) {
    return <PagesHome />;
  }

  const page = pages[section];

  if (!page) {
    return (
      <main className="min-h-[60vh] px-4 py-20 text-center">
        <div className="mx-auto max-w-xl rounded-3xl border border-gray-100 bg-white p-10 shadow-sm">
          <FaCircleInfo className="mx-auto mb-5 text-5xl text-green" />

          <h1 className="mb-3 text-3xl font-bold text-second">
            Page Not Found
          </h1>

          <p className="mb-7 text-gray-500">
            The page you're looking for doesn't exist.
          </p>

          <Link
            to="/pages"
            className="inline-flex items-center gap-2 rounded-full bg-green px-7 py-3 font-semibold text-white transition hover:bg-second"
          >
            Back To Pages <FaArrowRight />
          </Link>
        </div>
      </main>
    );
  }

  const PageIcon = page.icon;

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F3F8F5]">
        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-green/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#82B440]/10 blur-3xl" />

        <div className={`relative mx-auto flex max-w-[1400px] flex-col items-center py-16 text-center sm:py-20 lg:py-24 ${responsivePadding}`}>
          <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-white text-3xl text-green shadow-md">
            <PageIcon />
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500">
            <Link to="/" className="transition hover:text-green">
              Home
            </Link>

            <FaArrowRight className="text-[10px]" />

            <Link to="/pages" className="transition hover:text-green">
              Pages
            </Link>

            <FaArrowRight className="text-[10px]" />

            <span className="font-semibold text-green">{page.title}</span>
          </div>

          <span className="mb-3 rounded-full bg-green/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-green">
            {page.label}
          </span>

          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-second sm:text-5xl">
            {page.title}
          </h1>

          <h2 className="mb-3 text-base font-semibold text-green sm:text-lg">
            {page.subtitle}
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            {page.description}
          </p>

          <div className="mt-8 h-1 w-20 rounded-full bg-green" />
        </div>
      </section>

      {/* Main Content */}
      <section className={`mx-auto grid max-w-[1400px] grid-cols-1 gap-8 py-12 sm:py-16 lg:grid-cols-[280px_1fr] lg:gap-12 ${responsivePadding}`}>
        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-second">
            Information
          </h3>

          <div className="mb-5 h-px bg-gray-100" />

          <nav className="flex flex-col gap-2">
            {pageLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.slug}
                  to={`/pages/${item.slug}`}
                  className={({ isActive }) =>
                    `group flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-green text-white shadow-md shadow-green/20"
                        : "text-gray-600 hover:bg-[#F3F8F5] hover:text-green"
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="text-base" />
                    {item.title}
                  </span>

                  <FaArrowRight className="text-xs opacity-60 transition-transform group-hover:translate-x-1" />
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Dynamic Content */}
        <div className="min-w-0">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green/10 text-xl text-green">
              <PageIcon />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-green">
                Grabit Information
              </span>

              <h2 className="text-2xl font-bold text-second sm:text-3xl">
                {page.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {page.content.map((item, index) => (
              <article
                key={item.heading}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green/30 hover:shadow-lg sm:p-8"
              >
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F8F5] font-bold text-green transition-colors group-hover:bg-green group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-lg font-bold text-second sm:text-xl">
                    {item.heading}
                  </h3>
                </div>

                <p className="text-sm leading-8 text-gray-500 sm:pl-14 sm:text-base">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          {/* Help Card */}
          <div className="relative mt-8 overflow-hidden rounded-2xl bg-second p-7 text-white sm:p-10">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/5" />

            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <span className="mb-2 block text-sm font-semibold text-[#A8D8BD]">
                  NEED MORE HELP?
                </span>

                <h3 className="mb-2 text-2xl font-bold">
                  We're Here For You
                </h3>

                <p className="max-w-lg text-sm leading-7 text-gray-300">
                  Have more questions? Visit our help center to find the assistance you need.
                </p>
              </div>

              <Link
                to="/help"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-green px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-second"
              >
                Get Help <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
