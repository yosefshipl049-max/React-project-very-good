
import { Link } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa6";

const TlinksNavFour = [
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
      { name: "About Us", path: "/pages/about" },
      { name: "Contact Us", path: "/pages/contact" },
      { name: "FAQ", path: "/pages/faq" },
    ],
  },
  {
    name: "Offers",
    path: "/offers",
  },
];

export default function LinksNavFour() {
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

          {item.columns && (
            <div
              className="
                absolute top-full left-1/2 z-50 w-[min(850px,calc(100vw-32px))]
                -translate-x-[calc(50%+30px)] pt-3
                invisible -translate-y-3 opacity-0
                transition-all duration-300 ease-in-out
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

          {item.down && (
            <div
              className="
                absolute top-full left-0 z-50 w-[220px] pt-3
                invisible -translate-y-3 opacity-0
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
