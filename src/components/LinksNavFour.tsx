import { useState } from "react";
import { Link } from "react-router-dom";
import { FaAngleDown, FaPlus, FaMinus } from "react-icons/fa6";

type TSubLink = {
  name: string;
  path: string;
};

type TColumn = {
  title: string;
  links: TSubLink[];
};

type TNavItem = {
  name: string;
  path: string;
  down?: TSubLink[];
  columns?: TColumn[];
};

type LinksNavFourProps = {
  mobile?: boolean;
  onNavigate?: () => void;
};

const TlinksNavFour: TNavItem[] = [
  {
    name: "Home",
    path: "/",
    down: [
      { name: "Grocery", path: "/home/grocery" },
      { name: "Fashion", path: "/home/fashion" },
      { name: "Fashion 2", path: "/home/fashion-2" },
    ],
  },
  {
    name: "Categories",
    path: "/categoris",
    columns: [
      {
        title: "Classic",
        links: [
          { name: "Dairy & Bakery", path: "/categoris/dairy" },
          { name: "Fruits", path: "/categoris/fruits" },
          { name: "Vegetables", path: "/categoris/vegetables" },
          { name: "Meat & Fish", path: "/categoris/meat" },
          { name: "Seafood", path: "/categoris/seafood" },
        ],
      },
      {
        title: "Banner",
        links: [
          { name: "Snacks", path: "/categoris/snacks" },
          { name: "Beverages", path: "/categoris/beverages" },
          { name: "Breakfast", path: "/categoris/breakfast" },
          { name: "Frozen Food", path: "/categoris/frozen" },
          { name: "Organic Food", path: "/categoris/organic" },
        ],
      },
      {
        title: "Columns",
        links: [
          { name: "Rice & Grains", path: "/categoris/rice" },
          { name: "Cooking Oil", path: "/categoris/oil" },
          { name: "Spices", path: "/categoris/spices" },
          { name: "Canned Food", path: "/categoris/canned" },
          { name: "Sauces", path: "/categoris/sauces" },
        ],
      },
      {
        title: "List",
        links: [
          { name: "Milk & Cheese", path: "/categoris/milk" },
          { name: "Juices", path: "/categoris/juices" },
          { name: "Coffee & Tea", path: "/categoris/coffee" },
          { name: "Chocolate", path: "/categoris/chocolate" },
          { name: "Healthy Food", path: "/categoris/healthy" },
        ],
      },
    ],
  },
  {
    name: "Products",
    path: "/products",
    down: [
      { name: "New Products", path: "/products/new" },
      { name: "Featured Products", path: "/products/featured" },
      { name: "Best Sellers", path: "/products/best-sellers" },
      { name: "On Sale", path: "/products/on-sale" },
    ],
  },
  {
    name: "Blog",
    path: "/blog",
    down: [
      { name: "Latest News", path: "/blog/latest" },
      { name: "Food & Recipes", path: "/blog/recipes" },
      { name: "Health Tips", path: "/blog/health" },
      { name: "Nutrition", path: "/blog/nutrition" },
      { name: "Lifestyle", path: "/blog/lifestyle" },
      { name: "Cooking Tips", path: "/blog/cooking" },
    ],
  },
  {
    name: "Pages",
    path: "/pages",
    down: [
      { name: "About Us", path: "/pages/about-us" },
      { name: "Delivery Information", path: "/pages/delivery" },
      { name: "Legal Notice", path: "/pages/legal-notice" },
      { name: "Terms & Conditions", path: "/pages/terms-and-conditions" },
      { name: "Secure Payment", path: "/pages/secure-payment" },
      { name: "Contact Us", path: "/pages/contact-us" },
      { name: "Return Policy", path: "/pages/return-policy" },
      { name: "Payment Methods", path: "/pages/payments" },
      { name: "Become a Vendor", path: "/pages/become-a-vendor" },
      { name: "Affiliate Program", path: "/pages/affiliate-program" },
    ],
  },
  {
    name: "Offers",
    path: "/offers",
  },
];

export default function LinksNavFour({
  mobile = false,
  onNavigate,
}: LinksNavFourProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (name: string) => {
    setOpenItem((current) => (current === name ? null : name));
  };

  // Mobile Accordion
  if (mobile) {
    return (
      <ul className="flex flex-col">
        {TlinksNavFour.map((item) => {
          const hasChildren =
            Boolean(item.down?.length) || Boolean(item.columns?.length);

          const isOpen = openItem === item.name;

          return (
            <li key={item.name} className="border-b border-gray-100">
              {/* Main Link and Plus Button */}
              <div className="flex items-center justify-between gap-3 py-3">
                <Link
                  to={item.path}
                  onClick={onNavigate}
                  className="flex-1 text-base font-medium text-gray-700 transition-colors duration-300 hover:text-[#4bb58f]"
                >
                  {item.name}
                </Link>

                {hasChildren && (
                  <button
                    type="button"
                    onClick={() => toggleItem(item.name)}
                    aria-label={`${isOpen ? "Close" : "Open"} ${item.name}`}
                    aria-expanded={isOpen}
                    className="flex size-8 shrink-0 items-center justify-center rounded-md text-gray-600 transition-colors duration-300 hover:bg-[#4bb58f]/10 hover:text-[#4bb58f]"
                  >
                    {isOpen ? (
                      <FaMinus className="text-sm" />
                    ) : (
                      <FaPlus className="text-sm" />
                    )}
                  </button>
                )}
              </div>

              {/* Animated Submenu */}
              {hasChildren && (
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    {/* Normal Links */}
                    {item.down && (
                      <ul className="ml-3 flex flex-col border-l-2 border-[#4bb58f]/30 pb-3 pl-3">
                        {item.down.map((subItem) => (
                          <li key={subItem.path}>
                            <Link
                              to={subItem.path}
                              onClick={onNavigate}
                              className="block rounded-md px-3 py-2 text-sm text-gray-500 transition-colors duration-300 hover:bg-[#4bb58f]/10 hover:text-[#4bb58f]"
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Categories Columns */}
                    {item.columns && (
                      <div className="ml-3 flex flex-col gap-4 border-l-2 border-[#4bb58f]/30 pb-3 pl-3">
                        {item.columns.map((column) => (
                          <div key={column.title}>
                            <h3 className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-[#4bb58f]">
                              {column.title}
                            </h3>

                            <ul className="flex flex-col">
                              {column.links.map((link) => (
                                <li key={link.path}>
                                  <Link
                                    to={link.path}
                                    onClick={onNavigate}
                                    className="block rounded-md px-3 py-2 text-sm text-gray-500 transition-colors duration-300 hover:bg-[#4bb58f]/10 hover:text-[#4bb58f]"
                                  >
                                    {link.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  // Desktop Navigation
  return (
    <ul className="flex items-center gap-5 xl:gap-7">
      {TlinksNavFour.map((item) => (
        <li key={item.name} className="relative group">
          <Link
            to={item.path}
            className="flex items-center gap-2 py-4 text-gray-700 transition-colors duration-300 hover:text-[#4bb58f]"
          >
            <span>{item.name}</span>

            {(item.down || item.columns) && (
              <FaAngleDown className="text-xs transition-transform duration-300 group-hover:rotate-180" />
            )}
          </Link>

          {/* Categories Mega Menu */}
          {item.columns && (
            <div
              className="
                invisible absolute left-1/2 top-full z-50
                w-[min(850px,calc(100vw-32px))]
                -translate-x-[calc(50%+30px)] translate-y-[-12px] pt-3
                opacity-0 transition-all duration-300 ease-in-out
                group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
              "
            >
              <div className="grid grid-cols-2 gap-5 rounded-xl border border-gray-100 bg-white p-5 shadow-xl md:grid-cols-4 md:gap-6 md:p-6">
                {item.columns.map((column) => (
                  <div key={column.title} className="min-w-0">
                    <h3 className="mb-4 border-b border-gray-100 pb-3 text-sm font-bold uppercase tracking-wider text-[#4bb58f]">
                      {column.title}
                    </h3>

                    <ul className="flex flex-col gap-1">
                      {column.links.map((link) => (
                        <li key={link.path}>
                          <Link
                            to={link.path}
                            className="block rounded-lg px-2 py-2 text-sm text-gray-500 transition-all duration-300 hover:bg-[#4bb58f]/10 hover:pl-4 hover:text-[#4bb58f]"
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Normal Desktop Dropdown */}
          {item.down && (
            <div
              className="
                invisible absolute left-0 top-full z-50 w-[220px] pt-3
                -translate-y-3 opacity-0
                transition-all duration-300 ease-in-out
                group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
              "
            >
              <ul className="flex flex-col gap-1 rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
                {item.down.map((subItem) => (
                  <li key={subItem.path}>
                    <Link
                      to={subItem.path}
                      className="block rounded-lg p-3 text-sm text-gray-500 transition-all duration-300 hover:bg-[#4bb58f]/10 hover:pl-5 hover:text-[#4bb58f]"
                    >
                      {subItem.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
