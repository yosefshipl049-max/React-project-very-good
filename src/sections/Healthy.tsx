
import { Link } from "react-router-dom";
import image from "../assets/images/1 (2).jpg";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

const data = [
  {
    title: "Fresh Fruits Healthy Products",
    discription: "30% Of Sale",
  },
];

export default function Healthy() {
  return (
    <section className={`w-full py-7 sm:py-9 lg:py-12 ${responsivePadding}`}>
      <div className="relative mx-auto w-full overflow-hidden rounded-2xl min-h-[300px] sm:min-h-[380px] md:min-h-[450px]">

        <img
          src={image}
          alt="Fresh Fruits Healthy Products"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Content */}
        <div className="relative z-10 flex min-h-[300px] items-center justify-end p-5 sm:min-h-[380px] sm:p-8 md:min-h-[450px] md:p-10 lg:p-16">

          {data.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-[500px] text-right"
            >
              <h2 className="mb-4 text-2xl font-bold leading-tight text-second min-[375px]:text-3xl sm:text-4xl lg:text-5xl">
                {item.title}
              </h2>

              <p className="mb-6 text-lg font-semibold text-green sm:text-xl md:text-2xl">
                {item.discription}
              </p>

              <Link
                to="/products"
                className="inline-block rounded-lg bg-green px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 sm:px-7 sm:text-base"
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
