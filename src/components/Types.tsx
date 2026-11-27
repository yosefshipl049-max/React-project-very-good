
import { Link } from "react-router-dom";

import {
  GiStrawberry,
  GiCarrot,
  GiFruitBowl,
  GiMilkCarton,
  GiBread,
  GiCupcake,
} from "react-icons/gi";

const Typee = [
  {
    id: 1,
    name: "Fruits",
    description: "Fresh juicy fruits",
    icons: <GiStrawberry />,
    discount: "30%",
    shadow: "rgba(75, 181, 143, 0.18)",
  },
  {
    id: 2,
    name: "Vegetables",
    description: "Fresh green vegetables",
    icons: <GiCarrot />,
    discount: null,
    shadow: "rgba(239, 68, 68, 0.18)",
  },
  {
    id: 3,
    name: "Groceries",
    description: "Daily grocery essentials",
    icons: <GiFruitBowl />,
    discount: "40%",
    shadow: "rgba(59, 130, 246, 0.18)",
  },
  {
    id: 4,
    name: "Dairy",
    description: "Fresh dairy products",
    icons: <GiMilkCarton />,
    discount: null,
    shadow: "rgba(234, 179, 8, 0.18)",
  },
  {
    id: 5,
    name: "Bakery",
    description: "Fresh baked goods",
    icons: <GiBread />,
    discount: "20%",
    shadow: "rgba(168, 85, 247, 0.18)",
  },
  {
    id: 6,
    name: "Snacks",
    description: "Tasty daily snacks",
    icons: <GiCupcake />,
    discount: null,
    shadow: "rgba(236, 72, 153, 0.18)",
  },
];

export default function Types() {
  return (
    <section className="container mx-auto py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
        {Typee.map((item) => (
          <Link
            to="/categories"
            key={item.id}
            className="
              group relative aspect-square rounded-xl
              border border-gray-100 bg-white
              flex flex-col items-center justify-center gap-3
              transition-all duration-500
              
            "
            style={{
              boxShadow: `-10px 0 18px 5px ${item.shadow}`,
              transition: "box-shadow 0.5s ease, transform 0.5s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 0 25px 12px ${item.shadow}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = `-10px 0 18px 5px ${item.shadow}`;
            }}
          >
            {item.discount && (
              <span className="absolute top-3 right-3 bg-green text-white text-xs font-semibold px-3 py-1 rounded-full">
                {item.discount}
              </span>
            )}

            <span className="text-green text-5xl">
              {item.icons}
            </span>

            <h3 className="text-second font-bold text-lg">
              {item.name}
            </h3>

            <p className="text-gray-500 text-sm">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
