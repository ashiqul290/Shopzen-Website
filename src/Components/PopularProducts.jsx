import React, { useRef } from "react";
import { Link } from "react-router";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// All image imports
import TopPicksForBangladeshIMG1 from "../assets/InternationalTopSellerImg/51FwUFEWzuL._AC_SY200_.jpg"; 
import TopPicksForBangladeshIMG2 from "../assets/InternationalTopSellerImg/51HGSKCft0L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG3 from "../assets/InternationalTopSellerImg/51y7YiX9oaL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG4 from "../assets/InternationalTopSellerImg/61F20mfF8JL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG5 from "../assets/InternationalTopSellerImg/61GriE0LCGL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG6 from "../assets/InternationalTopSellerImg/61OGwe6T+9L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG7 from "../assets/InternationalTopSellerImg/61tuusANmVL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG8 from "../assets/InternationalTopSellerImg/61TwJX6+OyL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG9 from "../assets/InternationalTopSellerImg/61Xsz1yLEML._AC_SY200_.jpg";
import TopPicksForBangladeshIMG10 from "../assets/InternationalTopSellerImg/71-AgLIZW8L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG11 from "../assets/InternationalTopSellerImg/71E1uAqLH8L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG12 from "../assets/InternationalTopSellerImg/71IOwmW84xL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG13 from "../assets/InternationalTopSellerImg/71kXGcJxCIL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG14 from "../assets/InternationalTopSellerImg/71OSU4d58mL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG15 from "../assets/InternationalTopSellerImg/71UZkfOcdoL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG16 from "../assets/InternationalTopSellerImg/71wGv7Fh2AL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG17 from "../assets/InternationalTopSellerImg/71XaTbmOiJL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG18 from "../assets/InternationalTopSellerImg/81ABP+h90EL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG19 from "../assets/InternationalTopSellerImg/81FGZ9xxi5L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG20 from "../assets/InternationalTopSellerImg/81J7c0AhIiL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG21 from "../assets/InternationalTopSellerImg/81kTCHXdkBL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG22 from "../assets/InternationalTopSellerImg/81S6FPdEHWL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG23 from "../assets/InternationalTopSellerImg/616sd9yyK+L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG24 from "../assets/InternationalTopSellerImg/618QXqwgpiL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG25 from "../assets/InternationalTopSellerImg/812xaF1HIqL._AC_SY200_ (1).jpg";
import TopPicksForBangladeshIMG26 from "../assets/InternationalTopSellerImg/819arjUztgL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG27 from "../assets/InternationalTopSellerImg/6147842augL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG28 from "../assets/InternationalTopSellerImg/51RFsSWjCEL._AC_SY200_.jpg";

const IMAGES = [
  TopPicksForBangladeshIMG1,
  TopPicksForBangladeshIMG2,
  TopPicksForBangladeshIMG3,
  TopPicksForBangladeshIMG4,
  TopPicksForBangladeshIMG5,
  TopPicksForBangladeshIMG6,
  TopPicksForBangladeshIMG7,
  TopPicksForBangladeshIMG8,
  TopPicksForBangladeshIMG9,
  TopPicksForBangladeshIMG10,
  TopPicksForBangladeshIMG11,
  TopPicksForBangladeshIMG12,
  TopPicksForBangladeshIMG13,
  TopPicksForBangladeshIMG14,
  TopPicksForBangladeshIMG15,
  TopPicksForBangladeshIMG16,
  TopPicksForBangladeshIMG17,
  TopPicksForBangladeshIMG18,
  TopPicksForBangladeshIMG19,
  TopPicksForBangladeshIMG20,
  TopPicksForBangladeshIMG21,
  TopPicksForBangladeshIMG22,
  TopPicksForBangladeshIMG23,
  TopPicksForBangladeshIMG24,
  TopPicksForBangladeshIMG25,
  TopPicksForBangladeshIMG26,
  TopPicksForBangladeshIMG27,
  TopPicksForBangladeshIMG28,
];

const PopularProducts = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <div className="bg-white border-gray-200 shadow-gray-400 shadow-[0_0_5px] px-4 py-5 rounded-lg mt-4 relative">
      <h2 className="text-2xl font-bold mb-5">International top sellers in Home</h2>

      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-md shadow cursor-pointer"
      >
        <IoIosArrowBack className="text-3xl" />
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-md shadow cursor-pointer"
      >
        <IoIosArrowForward className="text-3xl" />
      </button>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 py-4 scroll-smooth"
      >
        {IMAGES.map((src, index) => (
          <Link to={""} key={index} className="min-w-[200px] cursor-pointer flex justify-center">
            <img src={src} alt="product" className=" h-50 rounded" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularProducts;
