import React, { useRef } from "react";
import { Link } from "react-router";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// All image imports
import BestSellersinComputersAccessoriesIMG1 from "../assets/Popular products in Wireless internationally IMG/51mItRL61JL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG2 from "../assets/Popular products in Wireless internationally IMG/51oKJkR+k9L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG3 from "../assets/Popular products in Wireless internationally IMG/61+xl659urL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG4 from "../assets/Popular products in Wireless internationally IMG/61AeMR7FjWL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG5 from "../assets/Popular products in Wireless internationally IMG/61AfYlS-zhL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG6 from "../assets/Popular products in Wireless internationally IMG/61D9UFpTAEL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG7 from "../assets/Popular products in Wireless internationally IMG/61hbC2QF4uL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG8 from "../assets/Popular products in Wireless internationally IMG/61KFOhixFEL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG9 from "../assets/Popular products in Wireless internationally IMG/61M4PsB+WNL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG10 from "../assets/Popular products in Wireless internationally IMG/61mYIgArfJL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG11 from "../assets/Popular products in Wireless internationally IMG/61OVnZKUvSL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG12 from "../assets/Popular products in Wireless internationally IMG/61rF6ql8UzL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG13 from "../assets/Popular products in Wireless internationally IMG/61t3Sds7j9L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG14 from "../assets/Popular products in Wireless internationally IMG/61WNLPLN7fL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG15 from "../assets/Popular products in Wireless internationally IMG/61xV4GQXm0L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG16 from "../assets/Popular products in Wireless internationally IMG/71DD1juSg8L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG17 from "../assets/Popular products in Wireless internationally IMG/71Dx-Ixgc6L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG18 from "../assets/Popular products in Wireless internationally IMG/71E63YUnURL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG19 from "../assets/Popular products in Wireless internationally IMG/71eFlD0DBnL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG20 from "../assets/Popular products in Wireless internationally IMG/71kF7Gumz0L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG21 from "../assets/Popular products in Wireless internationally IMG/71lHHStGynL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG22 from "../assets/Popular products in Wireless internationally IMG/71NVqDF+30L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG23 from "../assets/Popular products in Wireless internationally IMG/71OeKeufmnL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG24 from "../assets/Popular products in Wireless internationally IMG/71Ryl5xKbuL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG25 from "../assets/Popular products in Wireless internationally IMG/71UdLCUYa+L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG26 from "../assets/Popular products in Wireless internationally IMG/71V3nAASIdL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG27 from "../assets/Popular products in Wireless internationally IMG/81i-mXjpegL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG28 from "../assets/Popular products in Wireless internationally IMG/617Z4AFFkEL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG29 from "../assets/Popular products in Wireless internationally IMG/710LLWDdufL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG30 from "../assets/Popular products in Wireless internationally IMG/716F1ux70NL._AC_SY200_.jpg";

const IMAGES = [
  BestSellersinComputersAccessoriesIMG1,
  BestSellersinComputersAccessoriesIMG2,
  BestSellersinComputersAccessoriesIMG3,
  BestSellersinComputersAccessoriesIMG4,
  BestSellersinComputersAccessoriesIMG5,
  BestSellersinComputersAccessoriesIMG6,
  BestSellersinComputersAccessoriesIMG7,
  BestSellersinComputersAccessoriesIMG8,
  BestSellersinComputersAccessoriesIMG9,
  BestSellersinComputersAccessoriesIMG10,
  BestSellersinComputersAccessoriesIMG11,
  BestSellersinComputersAccessoriesIMG12,
  BestSellersinComputersAccessoriesIMG13,
  BestSellersinComputersAccessoriesIMG14,
  BestSellersinComputersAccessoriesIMG15,
  BestSellersinComputersAccessoriesIMG16,
  BestSellersinComputersAccessoriesIMG17,
  BestSellersinComputersAccessoriesIMG18,
  BestSellersinComputersAccessoriesIMG19,
  BestSellersinComputersAccessoriesIMG20,
  BestSellersinComputersAccessoriesIMG21,
  BestSellersinComputersAccessoriesIMG22,
  BestSellersinComputersAccessoriesIMG23,
  BestSellersinComputersAccessoriesIMG24,
  BestSellersinComputersAccessoriesIMG25,
  BestSellersinComputersAccessoriesIMG26,
  BestSellersinComputersAccessoriesIMG27,
  BestSellersinComputersAccessoriesIMG28,
  BestSellersinComputersAccessoriesIMG29,
  BestSellersinComputersAccessoriesIMG30,
];

const PopularproductsinWirelessinternationally = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <div className="bg-white border-gray-200 shadow-gray-400 shadow-[0_0_5px] px-4 py-5 rounded-lg mt-4 relative">
      <h2 className="text-2xl font-bold mb-5">
        Best Sellers in Computers & Accessories
      </h2>

      <button
        onClick={scrollLeft}
        className="absolute left-0  top-1/2 -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-md shadow cursor-pointer"
      >
        <IoIosArrowBack className="text-3xl" />
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-0  top-1/2 -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-md shadow cursor-pointer"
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
            className="min-w-[230px] cursor-pointer flex justify-center"
          >
            <img src={src} alt="product" className=" h-50 rounded" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularproductsinWirelessinternationally;
