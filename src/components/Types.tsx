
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

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

export default function Types() {
  return (
    <section
      className={`w-full py-6 sm:py-8 lg:py-12 ${responsivePadding}`}
    >
      <div className="grid grid-cols-2 gap-3 min-[501px]:gap-4 md:grid-cols-3 lg:gap-5 xl:grid-cols-6">
        {Typee.map((item) => (
          <Link
            to={`/categoris/${item.name.toLowerCase()}`}
            key={item.id}
            className="
              group relative flex aspect-square
              flex-col items-center justify-center
              gap-2 overflow-hidden rounded-xl
              border border-gray-100 bg-white
              p-2
              transition-transform duration-500
              hover:-translate-y-1
              min-[501px]:gap-3 min-[501px]:p-3
              md:gap-3 md:p-4
            "
            style={{
              boxShadow: `-10px 0 18px 5px ${item.shadow}`,
              transition:
                "box-shadow 0.5s ease, transform 0.5s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                `0 0 25px 12px ${item.shadow}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow =
                `-10px 0 18px 5px ${item.shadow}`;
            }}
          >
            {item.discount && (
              <span
                className="
                  absolute right-2 top-2
                  rounded-full bg-green
                  px-2 py-1 text-[9px]
                  font-semibold text-white
                  min-[501px]:right-3 min-[501px]:top-3
                  min-[501px]:px-3 min-[501px]:text-xs
                "
              >
                {item.discount}
              </span>
            )}

            <span
              className="
                text-3xl text-green
                min-[375px]:text-4xl
                min-[501px]:text-5xl
                md:text-5xl
              "
            >
              {item.icons}
            </span>

            <h3
              className="
                text-center text-sm
                font-bold text-second
                min-[501px]:text-base
                md:text-lg
              "
            >
              {item.name}
            </h3>

            <p
              className="
                text-center text-[9px]
                text-gray-500
                min-[375px]:text-[10px]
                min-[501px]:text-xs
                md:text-sm
              "
            >
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
