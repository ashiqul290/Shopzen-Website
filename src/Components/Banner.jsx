import React from "react";
import imgSlider1 from "../assets/SliderImg/81mLoEvjbEL._SX3000_.jpg";
import imgSlider2 from "../assets/SliderImg/81hIlE5xocL._SX3000_.jpg";
import imgSlider3 from "../assets/SliderImg/619geyiQI5L._SX3000_.jpg";
import imgSlider4 from "../assets/SliderImg/71qcoYgEhzL._SX3000_.jpg";
import imgSlider5 from "../assets/SliderImg/61Yx5-N155L._SX3000_.jpg";
import Container from "./Container";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

function SampleNextArrow(props) {
  const { className, onClick } = props;
  return <div className={className} onClick={onClick} />;
}

function SamplePrevArrow(props) {
  const { className, onClick } = props;
  return <div className={className} onClick={onClick} />;
}

const Banner = () => {
  const sliderRef = React.useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: "linear",
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  return (
    <div className="mt-0 relative w-full">
      <Container>
        <div className="relative">
          {/* Arrows */}
          <div
            onClick={() => sliderRef.current.slickPrev()}
            className="cursor-pointer absolute top-1/2 -translate-y-1/2 left-2 z-10 text-4xl sm:text-5xl bg-gray-300/50 rounded-2xl p-2 hover:bg-gray-400/60 transition"
          >
            <IoIosArrowBack />
          </div>
          <div
            onClick={() => sliderRef.current.slickNext()}
            className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-2 z-10 text-4xl sm:text-5xl bg-gray-300/50 rounded-2xl p-2 hover:bg-gray-400/60 transition"
          >
            <IoIosArrowForward />
          </div>

          {/* Slider */}
          <Slider ref={sliderRef} {...settings}>
            {[imgSlider1, imgSlider2, imgSlider3, imgSlider4, imgSlider5].map(
              (img, index) => (
                <div key={index} className="w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] outline-none">
                  <img
                    src={img}
                    alt={`slider-${index}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )
            )}
          </Slider>
        </div>
      </Container>
    </div>
  );
};

export default Banner;
