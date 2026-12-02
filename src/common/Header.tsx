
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


const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)] pt-10";

export default function Header() {
  return (
    <header className={`w-full overflow-hidden ${responsivePadding}`}>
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
        pagination={{ clickable: true }}
        className="header-slider w-full"
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative flex min-h-[350px] w-full items-center overflow-hidden rounded-[10px] sm:min-h-[420px] md:min-h-[480px] lg:min-h-[540px] xl:min-h-[650px]">

              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/5" />

              {/* Content - بدون Padding إضافي */}
              <div className="relative z-10 w-full pl-[clamp(16px,3.5vw,50px)]">
                <div className="flex max-w-2xl flex-col items-start gap-3 sm:gap-4 md:gap-5">

                  <p className="text-xs font-medium leading-5 text-green sm:text-base md:text-lg xl:text-xl">
                    {slide.description}
                  </p>

                  <h2 className="max-w-[550px] text-2xl font-bold leading-tight text-second sm:text-4xl md:text-5xl xl:text-6xl">
                    {slide.title}
                  </h2>

                  <button className="cursor-pointer rounded-md bg-second px-5 py-2.5 text-white transition-all duration-300 hover:bg-green sm:px-7 md:px-9 md:py-3">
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
