import React, { useRef } from "react";
import { Link } from "react-router";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// All image imports
import TopPicksForBangladeshIMG1 from "../assets/TopPicksForBangladeshIMG/51lP01--ejL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG2 from "../assets/TopPicksForBangladeshIMG/51m7L9bQI8L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG3 from "../assets/TopPicksForBangladeshIMG/51N2qVDsS8L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG4 from "../assets/TopPicksForBangladeshIMG/61+l3-JdtRL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG5 from "../assets/TopPicksForBangladeshIMG/61baox2Ih-L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG6 from "../assets/TopPicksForBangladeshIMG/61FrvAw250L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG7 from "../assets/TopPicksForBangladeshIMG/61gHRyBb8aL._AC_SY200_ (2).jpg";
import TopPicksForBangladeshIMG8 from "../assets/TopPicksForBangladeshIMG/61NobSZ3Y-L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG9 from "../assets/TopPicksForBangladeshIMG/61sS-XIvEXL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG10 from "../assets/TopPicksForBangladeshIMG/61TcjJ4qDZL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG11 from "../assets/TopPicksForBangladeshIMG/61VZz2GyYwL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG12 from "../assets/TopPicksForBangladeshIMG/61YK1e0xLOL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG13 from "../assets/TopPicksForBangladeshIMG/71BlK10KWBL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG14 from "../assets/TopPicksForBangladeshIMG/71cG+vYgWDL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG15 from "../assets/TopPicksForBangladeshIMG/71kW8aUN59L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG16 from "../assets/TopPicksForBangladeshIMG/71MQo8pHmBL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG17 from "../assets/TopPicksForBangladeshIMG/71MQo8pHmBL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG18 from "../assets/TopPicksForBangladeshIMG/71vaVoqKLyL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG19 from "../assets/TopPicksForBangladeshIMG/71YeODDxURL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG20 from "../assets/TopPicksForBangladeshIMG/71zuudgwrOL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG21 from "../assets/TopPicksForBangladeshIMG/81Dp7f+gWBL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG22 from "../assets/TopPicksForBangladeshIMG/81gMjOO-kyL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG23 from "../assets/TopPicksForBangladeshIMG/81i5KcFKysL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG24 from "../assets/TopPicksForBangladeshIMG/81nfnQMs75L._AC_SY200_.jpg";
import TopPicksForBangladeshIMG25 from "../assets/TopPicksForBangladeshIMG/81q94ZM9zjL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG26 from "../assets/TopPicksForBangladeshIMG/81sjJMsIhOL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG27 from "../assets/TopPicksForBangladeshIMG/510wm50VDHL._AC_SY200_.jpg";
import TopPicksForBangladeshIMG28 from "../assets/TopPicksForBangladeshIMG/817WrflosJL._AC_SY200_.jpg";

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

const TopPicksForBangladesh = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <div className="bg-white border-gray-200 shadow-gray-400 shadow-[0_0_5px] px-4 py-5 rounded-lg mt-4 relative">
      <h2 className="text-2xl font-bold mb-5">Top picks for Bangladesh</h2>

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

export default TopPicksForBangladesh;
