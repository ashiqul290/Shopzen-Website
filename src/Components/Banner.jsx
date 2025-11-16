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
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      onClick={onClick}
    />
  );
}

function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      onClick={onClick}
    />
  );
}


const Banner = () => {
   const sliderRef = React.useRef(null);

  var settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: "linear",
      nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };

  return (
    <>
      <div className="mt-0 relative ">
        <Container>
          <div className=" relative">
        <div
        onClick={() => sliderRef.current.slickPrev()}
         className=" cursor-pointer  absolute top-20 left-0 z-10 text-5xl bg-gray-300/50 rounded-2xl">
          <IoIosArrowBack />
        </div>
        <div onClick={() => sliderRef.current.slickNext()} className=" cursor-pointer absolute top-20 right-0 z-10 text-5xl bg-gray-300/50 rounded-2xl">
          <IoIosArrowForward />
        </div>
          <Slider ref={sliderRef} {...settings}>
              <div className="w-full h-130 outline-none">
                <img src={imgSlider1} alt="" />
              </div>
              <div className="w-full h-130 outline-none">
                <img src={imgSlider2} alt="" />
              </div>
              <div className="w-full h-130 outline-none">
                <img src={imgSlider3} alt="" />
              </div>
              <div className="w-full h-130 outline-none">
                <img src={imgSlider4} alt="" />
              </div>
              <div className="w-full h-130 outline-none">
                <img src={imgSlider5} alt="" />
              </div>
              
          </Slider>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Banner;
