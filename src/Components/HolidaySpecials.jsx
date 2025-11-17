import React, { useRef } from "react";
import { Link } from "react-router";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// All image imports
import TopPicksForBangladeshIMG1 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Deals_on_Computer_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG2 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Deals_on_Fashion_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG3 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Deals_on_Toys__Games_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG4 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Deals_under_50_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG5 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Electronics_Gift_Guide_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG6 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Gift_guides_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG7 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Holiday_deals_1X_EN._CB539178044_.jpg";
import TopPicksForBangladeshIMG8 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Holiday_Fashion__1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG9 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Holiday_Home_Decor_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG10 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Holiday_Toys_List_1X_EN._CB541659723_.jpg";
import TopPicksForBangladeshIMG11 from "../assets/Holiday Specials IMG/Fuji_HolidayGG_Shoveler_Most_loved_deals_1X_EN._CB541659723_.jpg";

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
];

const HolidaySpecials = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -215, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 215, behavior: "smooth" });
  };

  return (
    <div className="bg-white border-gray-200 shadow-gray-400 shadow-[0_0_5px] px-4 py-5 rounded-lg mt-4 relative">
      <h2 className="text-2xl font-bold mb-5">
        International top sellers in Home
      </h2>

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
          <Link
            to={""}
            key={index}
            className="min-w-[200px] cursor-pointer flex justify-center"
          >
            <img src={src} alt="product" className=" h-50 rounded" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HolidaySpecials;
