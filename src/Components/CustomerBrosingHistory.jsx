import React, { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import { Link } from "react-router";

const ITEMS_PER_PAGE = 4;

const products = [
  {
    id: 1,
    title: "MOZA R3 Racing Wheel and Pedals Bundle for Xbox & PC",
    image: "https://images-na.ssl-images-amazon.com/images/I/61myiJajIRL._AC_UL165_SR165,165_.jpg",
    price: 339.99,
    shipping: "$116.92 shipping",
    rating: 4.5,
    reviews: 83,
    badge: "Shopzen's Choice",
    eta: "Friday, Nov 28",
  },
  {
    id: 2,
    title: "ZSX Tire Inflator Portable Air Compressor",
    image: "https://images-na.ssl-images-amazon.com/images/I/71fLpU0YgnL._AC_UL165_SR165,165_.jpg",
    price: 27.99,
    shipping: "$30.54 shipping",
    rating: 4.3,
    reviews: 1037,
    eta: "Thursday, Nov 27",
  },
  {
    id: 3,
    title: "MOZA Racing SR-P Lite Brake Pedal Performance Kit",
    image: "https://images-na.ssl-images-amazon.com/images/I/51zDcTWXnpL._AC_UL165_SR165,165_.jpg",
    price: 46.99,
    shipping: "$26.59 shipping",
    rating: 4.6,
    reviews: 58,
    eta: "Thursday, Nov 27",
  },
  {
    id: 4,
    title: "MOZA R5 Bundle Kit Racing Gaming Simulator",
    image: "https://images-na.ssl-images-amazon.com/images/I/61LpbgKwWnL._AC_UL165_SR165,165_.jpg",
    price: 399.99,
    shipping: "$76.14 shipping",
    rating: 4.4,
    reviews: 28,
    eta: "Tuesday, Dec 2",
  },
  {
    id: 5,
    title: "PXN VD4 Bundle F - PC Sim Racing Setup",
    image: "https://images-na.ssl-images-amazon.com/images/I/71tmpmfiIVL._AC_UL165_SR165,165_.jpg",
    price: 299.0,
    shipping: "$185.39 shipping",
    rating: 4.1,
    reviews: 11,
    eta: "Tuesday, Dec 2",
  },
  
  {
    id: 1,
    title: "MOZA R3 Racing Wheel and Pedals Bundle for Xbox & PC",
    image: "https://images-na.ssl-images-amazon.com/images/I/711Yoqp8aEL._AC_UL165_SR165,165_.jpg",
    price: 339.99,
    shipping: "$116.92 shipping",
    rating: 4.5,
    reviews: 83,
    badge: "Shopzen's Choice",
    eta: "Friday, Nov 28",
  },
  {
    id: 2,
    title: "ZSX Tire Inflator Portable Air Compressor",
    image: "https://images-na.ssl-images-amazon.com/images/I/71vf7FTHtAL._AC_UL165_SR165,165_.jpg",
    price: 27.99,
    shipping: "$30.54 shipping",
    rating: 4.3,
    reviews: 1037,
    eta: "Thursday, Nov 27",
  },
  {
    id: 3,
    title: "MOZA Racing SR-P Lite Brake Pedal Performance Kit",
    image: "https://images-na.ssl-images-amazon.com/images/I/71fLpU0YgnL._AC_UL165_SR165,165_.jpg",
    price: 46.99,
    shipping: "$26.59 shipping",
    rating: 4.6,
    reviews: 58,
    eta: "Thursday, Nov 27",
  },
  {
    id: 4,
    title: "MOZA R5 Bundle Kit Racing Gaming Simulator",
    image: "https://images-na.ssl-images-amazon.com/images/I/61PPDqtaPcL._AC_UL165_SR165,165_.jpg",
    price: 399.99,
    shipping: "$76.14 shipping",
    rating: 4.4,
    reviews: 28,
    eta: "Tuesday, Dec 2",
  },
  {
    id: 5,
    title: "PXN VD4 Bundle F - PC Sim Racing Setup",
    image: "https://images-na.ssl-images-amazon.com/images/I/613+EYsHHlL._AC_UL165_SR165,165_.jpg",
    price: 299.0,
    shipping: "$185.39 shipping",
    rating: 4.1,
    reviews: 11,
    eta: "Tuesday, Dec 2",
  },
  
  {
    id: 1,
    title: "MOZA R3 Racing Wheel and Pedals Bundle for Xbox & PC",
    image: "https://images-na.ssl-images-amazon.com/images/I/711Yoqp8aEL._AC_UL165_SR165,165_.jpg",
    price: 339.99,
    shipping: "$116.92 shipping",
    rating: 4.5,
    reviews: 83,
    badge: "Shopzen's Choice",
    eta: "Friday, Nov 28",
  },
  {
    id: 2,
    title: "ZSX Tire Inflator Portable Air Compressor",
    image: "https://images-na.ssl-images-amazon.com/images/I/71Bi0inHftL._AC_UL165_SR165,165_.jpg",
    price: 27.99,
    shipping: "$30.54 shipping",
    rating: 4.3,
    reviews: 1037,
    eta: "Thursday, Nov 27",
  },
  {
    id: 3,
    title: "MOZA Racing SR-P Lite Brake Pedal Performance Kit",
    image: "https://images-na.ssl-images-amazon.com/images/I/61VggGLn2YL._AC_UL165_SR165,165_.jpg",
    price: 46.99,
    shipping: "$26.59 shipping",
    rating: 4.6,
    reviews: 58,
    eta: "Thursday, Nov 27",
  },
  {
    id: 4,
    title: "MOZA R5 Bundle Kit Racing Gaming Simulator",
    image: "https://images-na.ssl-images-amazon.com/images/I/71gePyIFliL._AC_UL165_SR165,165_.jpg",
    price: 399.99,
    shipping: "$76.14 shipping",
    rating: 4.4,
    reviews: 28,
    eta: "Tuesday, Dec 2",
  },
  {
    id: 5,
    title: "PXN VD4 Bundle F - PC Sim Racing Setup",
    image: "https://images-na.ssl-images-amazon.com/images/I/51l7uboWgUL._AC_UL165_SR165,165_.jpg",
    price: 299.0,
    shipping: "$185.39 shipping",
    rating: 4.1,
    reviews: 11,
    eta: "Tuesday, Dec 2",
  },
  {
    id: 5,
    title: "PXN VD4 Bundle F - PC Sim Racing Setup",
    image: "https://images-na.ssl-images-amazon.com/images/I/71nhGeRWKzL._AC_UL165_SR165,165_.jpg",
    price: 299.0,
    shipping: "$185.39 shipping",
    rating: 4.1,
    reviews: 11,
    eta: "Tuesday, Dec 2",
  },

  
 

];

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="flex items-center mt-1">
      {Array(full).fill(0).map((_, i) => (
        <img key={i} src="/assets/star-full.png" className="w-4 h-4" />
      ))}
      {half && <img src="/assets/star-half.png" className="w-4 h-4" />}
      {Array(empty).fill(0).map((_, i) => (
        <img key={i} src="/assets/star-empty.png" className="w-4 h-4" />
      ))}
    </div>
  );
}

export default function CustomerBrosingHistory() {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  const goNext = () => setPage(prev => (prev + 1 < totalPages ? prev + 1 : 0));
  const goPrev = () => setPage(prev => (prev - 1 >= 0 ? prev - 1 : totalPages - 1));

  return (
    <div className="w-full bg-white my-10 rounded-md p-4 shadow-sm">

 
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-[20px] font-bold text-gray-800">
          Customers who viewed items in your browsing history also viewed
        </h2>
        <span className="text-sm text-gray-500">
          Page {page + 1} of {totalPages}
        </span>
      </div>

      <div className="relative overflow-hidden">


        <button
          onClick={goPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 
          rounded-full shadow flex items-center justify-center z-20 hover:bg-gray-100"
        >
          <IoIosArrowBack className="w-6 h-6" />
        </button>


        <div
          className="flex gap-4 px-12 py-2 transition-all duration-500"
          style={{
            width: `${products.length * 246}px`, 
            transform: `translateX(-${page * (100 / totalPages)}%)`,
          }}
        >
          {products.map((p, i) => (
            <div
              key={i}
              className="min-w-[230px] max-w-[230px] bg-white rounded-md p-3"
            >
              <div className="w-full h-40 flex items-center justify-center overflow-hidden">
                <img src={p.image} className="object-contain h-full" />
              </div>

              {p.badge && (
                <div className="mt-2 text-xs text-gray-700 font-medium">
                  <span className="bg-black text-white px-2 py-[2px] rounded-sm">
                    {p.badge}
                  </span>
                </div>
              )}

              <div className="mt-1 text-sm leading-tight text-gray-800 h-12 overflow-hidden">
                <Link to={""} className="hover:underline hover:text-purple-800 duration-200">
                  {p.title}
                </Link>
              </div>

              <div className="flex items-center gap-1 mt-1">
                <Stars rating={p.rating} />
                <span className="text-xs text-blue-600">{p.reviews}</span>
              </div>

              <div className="mt-2 text-lg font-semibold text-gray-900">
                ${p.price.toFixed(2)}
              </div>

              <div className="text-xs text-gray-600">{p.shipping}</div>

              <div className="text-xs text-gray-600 mt-1">
                Get it as soon as{" "}
                <span className="font-medium text-gray-800">{p.eta}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={goNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white w-10 h-10 
          rounded-full shadow flex items-center justify-center z-20 hover:bg-gray-100"
        >
          <MdOutlineArrowForwardIos className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
