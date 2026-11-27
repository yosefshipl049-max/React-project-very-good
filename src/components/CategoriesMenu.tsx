import { useState } from "react";
import { Link } from "react-router-dom";
import { LuMilk, LuApple, LuPopcorn, LuGlassWater } from "react-icons/lu";

const categories = [
  {
    name: "Dairy & Bakery",
    icon: LuMilk,
    columns: [
      {
        title: "Dairy",
        links: [
          { name: "Cauliflower", path: "/category/cauliflower" },
          { name: "Bell Peppers", path: "/category/bell-peppers" },
          { name: "Broccoli", path: "/category/broccoli" },
          { name: "Cabbage", path: "/category/cabbage" },
          { name: "Tomato", path: "/category/tomato" },
        ],
      },
      {
        title: "Bakery",
        links: [
          { name: "Cake And Pastry", path: "/category/cake-and-pastry" },
          { name: "Rusk Toast", path: "/category/rusk-toast" },
          { name: "Bread & Buns", path: "/category/bread-and-buns" },
          { name: "Chocolate Brownie", path: "/category/chocolate-brownie" },
          { name: "Cream Roll", path: "/category/cream-roll" },
        ],
      },
    ],
  },
  {
    name: "Fruits & Vegetable",
    icon: LuApple,
    columns: [
      {
        title: "Fruits",
        links: [
          { name: "Apple", path: "/category/apple" },
          { name: "Banana", path: "/category/banana" },
          { name: "Orange", path: "/category/orange" },
          { name: "Mango", path: "/category/mango" },
          { name: "Grapes", path: "/category/grapes" },
        ],
      },
      {
        title: "Vegetables",
        links: [
          { name: "Potato", path: "/category/potato" },
          { name: "Tomato", path: "/category/tomato" },
          { name: "Onion", path: "/category/onion" },
          { name: "Carrot", path: "/category/carrot" },
          { name: "Cucumber", path: "/category/cucumber" },
        ],
      },
    ],
  },
  {
    name: "Snack & Spice",
    icon: LuPopcorn,
    columns: [
      {
        title: "Snacks",
        links: [
          { name: "Chips", path: "/category/chips" },
          { name: "Biscuits", path: "/category/biscuits" },
          { name: "Chocolate", path: "/category/chocolate" },
          { name: "Popcorn", path: "/category/popcorn" },
          { name: "Cookies", path: "/category/cookies" },
        ],
      },
      {
        title: "Spices",
        links: [
          { name: "Black Pepper", path: "/category/black-pepper" },
          { name: "Turmeric", path: "/category/turmeric" },
          { name: "Cumin", path: "/category/cumin" },
          { name: "Paprika", path: "/category/paprika" },
          { name: "Cinnamon", path: "/category/cinnamon" },
        ],
      },
    ],
  },
  {
    name: "Juice & Drinks",
    icon: LuGlassWater,
    columns: [
      {
        title: "Juices",
        links: [
          { name: "Orange Juice", path: "/category/orange-juice" },
          { name: "Apple Juice", path: "/category/apple-juice" },
          { name: "Mango Juice", path: "/category/mango-juice" },
          { name: "Guava Juice", path: "/category/guava-juice" },
          { name: "Lemon Juice", path: "/category/lemon-juice" },
        ],
      },
      {
        title: "Drinks",
        links: [
          { name: "Water", path: "/category/water" },
          { name: "Milk", path: "/category/milk" },
          { name: "Soda", path: "/category/soda" },
          { name: "Iced Tea", path: "/category/iced-tea" },
          { name: "Energy Drinks", path: "/category/energy-drinks" },
        ],
      },
    ],
  },
];

export default function CategoriesMenu() {
  const [selected, setSelected] = useState(0);

  const category = categories[selected];

  return (
    <div className="w-[750px] bg-white shadow-xl rounded-xl border border-gray-100 p-5 flex gap-6">
      {/* Categories */}
      <div className="w-[230px] flex flex-col gap-2 shrink-0">
        {categories.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setSelected(index)}
              className={`flex items-center gap-3 p-4 rounded-lg border transition-all duration-300 cursor-pointer
                ${
                  selected === index
                    ? "bg-white border-[#4bb58f] text-[#4bb58f]"
                    : "bg-white border-gray-200 text-gray-600"
                }`}
            >
              <Icon className="text-xl shrink-0" />

              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Category Links */}
      <div className="flex-1 grid grid-cols-2 gap-6">
        {category.columns.map((column) => (
          <div key={column.title}>
            <h3 className="font-bold text-[#4bb58f] text-lg mb-4 pb-2 border-b border-[#4bb58f]/30">
              {column.title}
            </h3>

            <ul className="flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-500 hover:text-[#4bb58f] transition-colors duration-200"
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
  );
}
