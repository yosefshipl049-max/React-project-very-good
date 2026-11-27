
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import Slider_1 from "../assets/images/1 (1).jpg";
import Slider_2 from "../assets/images/2 (2).jpg";


const sliderData = [
  {
    id: 1,
    image: Slider_1,
    title: "Organic & healthy vegetables",
    description: "Starting at $ 20.00",
  },
  {
    id: 2,
    image: Slider_2,
    title: "Explore fresh & juicy fruits",
    description: "Starting at $ 29.99",
  },
];

export default function Header() {
  return (
    <header className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={true}
        speed={800}
        autoplay={{
          delay: 1300,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
        }}
        className="header-slider"
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative min-h-[650px] rounded flex items-center">

              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0"></div>

              <div className="relative z-10 container mx-auto px-6 md:px-25">
                <div className="max-w-2xl flex flex-col items-start gap-5">

                  <p className="text-green text-lg md:text-xl leading-8">
                    {slide.description}
                  </p>

                  <h2 className="max-w-[550px] text-4xl md:text-6xl font-bold text-second leading-tight">
                    {slide.title}
                  </h2>

                  <button
                    className="bg-second cursor-pointer hover:bg-green text-white px-9 py-3 rounded-md transition-all duration-300"
                  >
                    Shop Now
                  </button>

                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </header>
  );
}
