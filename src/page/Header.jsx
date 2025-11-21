import React, { useState } from "react";
import { Link } from "react-router";
import Container from "../Components/Container";
import { IoLocationOutline, IoCloseSharp } from "react-icons/io5";
import { FaBars, FaSearch, FaCaretDown } from "react-icons/fa";
import { BsFillCartFill } from "react-icons/bs";
import { IoIosArrowForward, IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { TbWorld } from "react-icons/tb";
import UnitedStates from '../assets/United States.png'

const Header = () => {
  let [showBar, setShowBar] = useState(false);
  let [showList, setShowList] = useState(false);
  let [showList2, setShowList2] = useState(false);

  return (
    <>
      <header className="bg-green-800 w-full">
        <Container>
          <nav className="flex flex-wrap md:flex-nowrap items-center justify-between gap-2 w-full px-2 py-1">
            <div className="py-3 hover:shadow-[0_0_4px] hover:shadow-white duration-500">
              <h2 className="text-xl font-bold text-white px-2">ShopZen</h2>
            </div>

            {/* Location */}
            <div className="hidden sm:flex items-center gap-1 hover:shadow-[0_0_4px] hover:shadow-white duration-500 px-1">
              <IoLocationOutline className="text-2xl text-white" />
              <div>
                <p className="text-[14px] text-white/70 font-medium">Deliver to</p>
                <h4 className="text-[16px] font-medium text-white">Bangladesh</h4>
              </div>
            </div>

            {/* Search */}
            <div className="flex-1 flex max-w-full md:max-w-md">
              <input
                className="hover:shadow-[0_0_5px] hover:shadow-black/50 w-full border border-gray-500 py-2 px-2 rounded-l-xl text-[16px] text-white outline-none focus:border-[2px] focus:shadow-[0_0_5px] focus:shadow-pink-300 duration-500 focus:border-pink-300 placeholder-white/70"
                type="search"
                placeholder="Search..."
              />
              <button className="border hover:shadow-[0_0_5px] hover:shadow-black/50 border-gray-500 py-3 px-4 rounded-r-xl duration-500 text-white focus:shadow-[0_0_5px] focus:shadow-pink-300 focus:bg-pink-300 focus:text-black focus:border-pink-300">
                <FaSearch className="text-[18px]" />
              </button>
            </div>

            {/* Account */}
            <button className="hidden md:flex items-end gap-1 hover:shadow-[0_0_4px] hover:shadow-white duration-500 p-1">
              <div>
                <h2 className="text-[14px] text-white">Hello, sign in</h2>
                <h3 className="text-[18px] text-white font-medium">Account & Lists</h3>
              </div>
              <FaCaretDown className="text-gray-200" />
            </button>

            {/* Orders */}
            <div className="hidden md:block hover:shadow-[0_0_4px] px-2 py-1 hover:shadow-white duration-500">
              <p className="text-[14px] text-white font-medium">Returns</p>
              <h4 className="text-[18px] font-bold text-white">& Orders</h4>
            </div>

            {/* Cart */}
            <div className="flex items-end relative hover:shadow-[0_0_4px] hover:shadow-white duration-500 py-2 px-2">
              <BsFillCartFill className="text-4xl text-gray-200" />
              <span className="absolute top-3 left-5 font-medium">0</span>
              <h3 className="font-bold text-white">Cart</h3>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden ml-2">
              <button onClick={() => setShowBar(!showBar)} className="text-white text-2xl">
                <FaBars />
              </button>
            </div>
          </nav>
        </Container>

        {/* Bottom Navigation */}
        <div className="bg-green-900 py-1 hidden md:block">
          <Container>
            <ul className="ml-2 flex gap-2 items-center flex-wrap">
              <li className="hover:shadow-gray-300 px-1 text-white font-medium py-2 duration-500 hover:shadow-[0_0_3px]">
                <Link href={""}>Today's Deals</Link>
              </li>
              <li className="hover:shadow-gray-300 px-1 text-white font-medium py-2 duration-500 hover:shadow-[0_0_3px]">
                <Link href={""}>Prime Video</Link>
              </li>
              <li className="hover:shadow-gray-300 px-1 text-white font-medium py-2 duration-500 hover:shadow-[0_0_3px]">
                <Link href={""}>Registry</Link>
              </li>
              <li className="hover:shadow-gray-300 px-1 text-white font-medium py-2 duration-500 hover:shadow-[0_0_3px]">
                <Link href={""}>Gift Cards</Link>
              </li>
              <li className="hover:shadow-gray-300 px-1 text-white font-medium py-2 duration-500 hover:shadow-[0_0_3px]">
                <Link href={""}>Customer Service</Link>
              </li>
              <li className="hover:shadow-gray-300 px-1 text-white font-medium py-2 duration-500 hover:shadow-[0_0_3px]">
                <Link href={""}>Sell</Link>
              </li>
            </ul>
          </Container>
        </div>

        {/* Mobile Side Menu */}
        {showBar && (
          <nav className="bg-white z-50 fixed inset-0 md:hidden overflow-auto p-6">
            <button onClick={() => setShowBar(false)} className="text-4xl bg-gray-300 rounded-[10px] p-2 cursor-pointer absolute top-4 right-4">
              <IoCloseSharp />
            </button>
            <h2 className="text-3xl font-bold text-green-700 mb-4">ShopZen</h2>
            {/* You can reuse the same menu items here for mobile */}
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
