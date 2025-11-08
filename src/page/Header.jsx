import React from "react";
import { Link } from "react-router";
import Container from "../Components/Container";
import { IoLocationOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { BsFillCartFill } from "react-icons/bs";

const Header = () => {
  return (
    <>
      <header className="bg-green-800 ">
        <Container className="">
          <nav className="flex items-center justify-between gap-2  w-full px-2 py-1">
            <div className="py-3 hover:shadow-[0_0_4px] hover:shadow-white duration-500">
              <h2 className="text-xl font-bold text-white px-2">ShopZen</h2>
            </div>
            <div className="flex items-center gap-1  hover:shadow-[0_0_4px] hover:shadow-white duration-500 px-1">
              <IoLocationOutline className="text-2xl text-white" />
              <div className="">
                <p className=" text-[14px] text-white/70 font-medium ">
                  Deliver to
                </p>
                <h4 className="text-[16px] font-medium text-white">
                  Bangladesh
                </h4>
              </div>
            </div>
            <div className=" flex ">
              <input
                className="hover:shadow-[0_0_5px] hover:shadow-black/50  w-130 border border-gray-500 py-2 px-2 rounded-l-xl text-[18px]  text-white outline-none    focus:border-[2px ] focus:shadow-[0_0_5px] focus:shadow-pink-300 duration-500 focus:border-pink-300"
                type="search"
                placeholder="Search...."
              />
              <button className="border hover:shadow-[0_0_5px] hover:shadow-black/50   border-gray-500 py-3 px-4 rounded-r-xl duration-500  text-white focus:shadow-[0_0_5px] focus:shadow-pink-300 focus:border-pink-300">
                <FaSearch className="text-[18px]" />
              </button>
            </div>
            <button className="flex items-end gap-1  hover:shadow-[0_0_4px] hover:shadow-white duration-500 p-1">
              <div className="">
                <h2 className="text-[14px] text-white ">Hello, sign in</h2>
                <h3 className="text-[18px] text-white font-medium ">
                  Account & Lists
                </h3>
              </div>
              <FaCaretDown className="text-gray-200" />
            </button>
            <div className=" hover:shadow-[0_0_4px] px-2 py-1 hover:shadow-white duration-500">
              <p className="text-[14px] text-white font-medium">Returns</p>
              <h4 className=" text-[18px] font-bold text-white">& Orders</h4>
            </div>
            <div className=" flex items-end relative  hover:shadow-[0_0_4px] hover:shadow-white duration-500 py-2 px-2">
              <BsFillCartFill className="text-4xl text-gray-200" />{" "}
              <span className=" absolute top-3 left-5 font-medium">0</span>
              <h3 className=" font-bold text-white">Cart</h3>
            </div>
          </nav>

          <ul>
            <li></li>
          </ul>
        </Container>
      </header>
    </>
  );
};

export default Header;
