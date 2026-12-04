
import { Link } from "react-router-dom";
import image from "../assets/images/3.jpg";

const data = [
  {
    title: "Fresh Fruits & Veggies",
    discription: "30% Of Sale",
  },
];

export default function Fresh() {
  return (
    <section className="w-full min-w-0">
      <div className="group relative min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] overflow-hidden rounded-2xl shadow-md">
        <img
          src={image}
          alt="Fresh Fruits Healthy Products"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-l from-black/65 via-black/30 to-transparent" />

        <div className="relative z-10 flex min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] items-center justify-end p-5 sm:p-7 md:p-9">
          {data.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-[280px] text-right"
            >
              <span className="mb-4 inline-block rounded-full bg-white/15 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm">
                Special Offer
              </span>

              <h2 className="mb-4 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                {item.title}
              </h2>

              <p className="mb-6 text-xl font-bold text-green sm:text-2xl">
                {item.discription}
              </p>

              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-lg bg-green px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-green"
              >
                Shop Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
