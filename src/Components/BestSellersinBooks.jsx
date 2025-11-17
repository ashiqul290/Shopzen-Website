import React, { useRef } from "react";
import { Link } from "react-router";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// All image imports
import BestSellersinComputersAccessoriesIMG1 from "../assets/Best Sellers in Books IMG/61KzpshHPZL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG2 from "../assets/Best Sellers in Books IMG/71bz6+HaRwL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG3 from "../assets/Best Sellers in Books IMG/71c+ReofeoL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG4 from "../assets/Best Sellers in Books IMG/71wiPj9w1KL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG5 from "../assets/Best Sellers in Books IMG/71X9FMy66NL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG6 from "../assets/Best Sellers in Books IMG/81AbM2vPvPL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG7 from "../assets/Best Sellers in Books IMG/81AHTyq2wVL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG8 from "../assets/Best Sellers in Books IMG/81c2ih2UJtL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG9 from "../assets/Best Sellers in Books IMG/81CWXchKvRL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG10 from "../assets/Best Sellers in Books IMG/81EqpfsDjzL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG11 from "../assets/Best Sellers in Books IMG/81JtkVD7g6L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG12 from "../assets/Best Sellers in Books IMG/81mpSoJzv4L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG13 from "../assets/Best Sellers in Books IMG/81p1nkYo4NL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG14 from "../assets/Best Sellers in Books IMG/81P9B8sY4AL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG15 from "../assets/Best Sellers in Books IMG/81PNtM1NfxL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG16 from "../assets/Best Sellers in Books IMG/81qsstEtrgL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG17 from "../assets/Best Sellers in Books IMG/81UCsZI8s1L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG18 from "../assets/Best Sellers in Books IMG/81VSQ2qlmjL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG19 from "../assets/Best Sellers in Books IMG/81ycxEs6EqL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG20 from "../assets/Best Sellers in Books IMG/81ZGp9ZGSvL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG21 from "../assets/Best Sellers in Books IMG/91cUuNGL-GL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG22 from "../assets/Best Sellers in Books IMG/91QEOvkzI9L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG23 from "../assets/Best Sellers in Books IMG/91WyMdm13iL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG24 from "../assets/Best Sellers in Books IMG/91ZVf3kNrcL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG25 from "../assets/Best Sellers in Books IMG/613znXUaEWL._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG26 from "../assets/Best Sellers in Books IMG/813k-BbIZ+L._AC_SY200_.jpg";
import BestSellersinComputersAccessoriesIMG27 from "../assets/Best Sellers in Books IMG/814LTJ3g+VL._AC_SY200_.jpg";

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
];

const BestSellersinBooks = () => {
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
            className="min-w-[160px] cursor-pointer flex justify-center"
          >
            <img src={src} alt="product" className=" h-50 rounded" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BestSellersinBooks;
