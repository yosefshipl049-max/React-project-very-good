
import { PiTruckLight } from "react-icons/pi";
import { FaHandHoldingHeart, FaDonate } from "react-icons/fa";
import { CiBadgeDollar } from "react-icons/ci";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

const data = [
  {
    title: "Free Shipping",
    icons: <PiTruckLight />,
    dicription: "Free shipping on all US order or order above $200",
  },
  {
    title: "24X7 Support",
    icons: <FaHandHoldingHeart />,
    dicription: "Contact us 24 hours a day, 7 days a week",
  },
  {
    title: "30 Days Return",
    icons: <CiBadgeDollar />,
    dicription: "Simply return it within 30 days for an exchange",
  },
  {
    title: "Payment Secure",
    icons: <FaDonate />,
    dicription: "Contact us 24 hours a day, 7 days a week",
  },
];

export default function Support() {
  return (
    <section
      className={`w-full bg-white py-7 sm:py-9 lg:py-12 ${responsivePadding}`}
    >
      <div className="mx-auto grid w-full grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-5">

        {data.map((item, index) => (
          <div
            key={index}
            className="group flex min-h-[140px] items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green/30 hover:shadow-lg min-[480px]:gap-4 sm:min-h-[150px] sm:p-5 lg:p-4 xl:p-5 cursor-pointer"
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green/10 text-green transition-all duration-300 group-hover:bg-green group-hover:text-white sm:size-14 xl:size-16">
              <span className="text-3xl sm:text-4xl">
                {item.icons}
              </span>
            </div>

            <div className="min-w-0">
              <h3 className="mb-2 text-sm font-bold text-second sm:text-base xl:text-lg">
                {item.title}
              </h3>

              <p className="text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                {item.dicription}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
