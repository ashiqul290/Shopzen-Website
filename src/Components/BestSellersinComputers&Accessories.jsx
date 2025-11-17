import React, { useRef } from "react";
import { Link } from "react-router";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// All image imports
import BestSellersinComputersAccessoriesIMG1 from "../assets/BestSellersinComputers&Accessories/51HbD2W7FtL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG2 from "../assets/BestSellersinComputers&Accessories/61c+MlYZ9qL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG3 from "../assets/BestSellersinComputers&Accessories/61D7vtclcsL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG4 from "../assets/BestSellersinComputers&Accessories/61d46oYQgdL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG5 from "../assets/BestSellersinComputers&Accessories/61j-0VbdDQL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG6 from "../assets/BestSellersinComputers&Accessories/61nq7N0igEL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG7 from "../assets/BestSellersinComputers&Accessories/71K00r5z4iL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG8 from "../assets/BestSellersinComputers&Accessories/71nVIiWEcgL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG9 from "../assets/BestSellersinComputers&Accessories/71oilmGrVuL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG10 from "../assets/BestSellersinComputers&Accessories/71OWtcxKgvL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG11 from "../assets/BestSellersinComputers&Accessories/414C25OyjML._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG12 from "../assets/BestSellersinComputers&Accessories/615HRY2dnML._AC_SY200_.jpg";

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
  BestSellersinComputersAccessoriesIMG12
];

const BestSellersinComputersAccessories = () => {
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
            className="min-w-[300px] cursor-pointer flex justify-center"
          >
            <img src={src} alt="product" className=" h-50 rounded" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BestSellersinComputersAccessories;
