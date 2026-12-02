
import { Link } from "react-router-dom";
import image from "../assets/images/2.jpg";

const data = [
  {
    title: "Fresh Fruits Healthy Products",
    discription: "30% Of Sale",
  },
];

export default function Healthy() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 py-8">
      <div className="relative w-full min-h-[300px] sm:min-h-[380px] md:min-h-[450px] rounded-2xl overflow-hidden">

        {/* Background Image */}
        <img
          src={image}
          alt="Fresh Fruits Healthy Products"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Content */}
        <div className="relative z-10 min-h-[300px] sm:min-h-[380px] md:min-h-[450px] flex items-center justify-end px-5 sm:px-10 md:px-16">

          {data.map((item, index) => (
            <div
              key={index}
              className="w-full sm:w-1/2 text-right"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-second leading-tight mb-4">
                {item.title}
              </h2>

              <p className="text-lg sm:text-xl md:text-2xl text-green font-semibold mb-6">
                {item.discription}
              </p>

              <Link
                to="/products"
                className="inline-block bg-green text-white px-7 py-3 rounded-lg font-semibold hover:opacity-90 transition cursor-pointer"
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
