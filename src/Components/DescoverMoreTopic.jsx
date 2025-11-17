import React from "react";
import { Link } from "react-router";

import DescoverMoreTopicimg1 from "../assets/DescoverMoreTopicIMG/Gear up to get fit img/Fuji_Defect_Reduction_1x_Clothing._SY116_CB549022351_.jpg";
import DescoverMoreTopicimg2 from "../assets/DescoverMoreTopicIMG/Gear up to get fit img/Fuji_Defect_Reduction_1x_Deals_Fitness._SY116_CB549022351_.jpg";
import DescoverMoreTopicimg3 from "../assets/DescoverMoreTopicIMG/Gear up to get fit img/Fuji_Defect_Reduction_1x_Equipment._SY116_CB549022351_.jpg";
import DescoverMoreTopicimg4 from "../assets/DescoverMoreTopicIMG/Gear up to get fit img/Fuji_Defect_Reduction_1x_Trackers._SY116_CB549022351_.jpg";

import WirelessTech1 from "../assets/DescoverMoreTopicIMG/Wireless Tech/Headphone_1x._SY116_CB566164844_.jpg";
import WirelessTech2 from "../assets/DescoverMoreTopicIMG/Wireless Tech/Smartphone_1x._SY116_CB566164844_.jpg";
import WirelessTech3 from "../assets/DescoverMoreTopicIMG/Wireless Tech/Tablet_1x._SY116_CB566164844_.jpg";
import WirelessTech4 from "../assets/DescoverMoreTopicIMG/Wireless Tech/Watches_1x._SY116_CB566164844_.jpg";

import funwithfamily1 from "../assets/DescoverMoreTopicIMG/fun with family IMg/Fuji_BTF_Quad_Cards_1x_Action_figure._SY116_CB558654384_.jpg";
import funwithfamily2 from "../assets/DescoverMoreTopicIMG/fun with family IMg/Fuji_BTF_Quad_Cards_1x_Playground_sets._SY116_CB558654384_.jpg";
import funwithfamily3 from "../assets/DescoverMoreTopicIMG/fun with family IMg/Fuji_BTF_Quad_Cards_1x_Pretend_Play_Toys._SY116_CB558654384_.jpg";
import funwithfamily4 from "../assets/DescoverMoreTopicIMG/fun with family IMg/Fuji_BTF_Quad_Cards_1x_STEM_toys_or_learning_toys._SY116_CB558654384_.jpg";

import PChereIMG1 from "../assets/DescoverMoreTopicIMG/PC here IMG/Fuji_Defect_Reduction_1x_Hard_Drives._SY116_CB549022351_.jpg";
import PChereIMG2 from "../assets/DescoverMoreTopicIMG/PC here IMG/Fuji_Defect_Reduction_1x_Laptop._SY116_CB549022351_.jpg";
import PChereIMG3 from "../assets/DescoverMoreTopicIMG/PC here IMG/Fuji_Defect_Reduction_1x_Monitors._SY116_CB549022351_.jpg";
import PChereIMG4 from "../assets/DescoverMoreTopicIMG/PC here IMG/Fuji_Defect_Reduction_1x_PC._SY116_CB549022351_.jpg";

const DescoverMoreTopic = () => {
  return (
    <>
      <div className="flex gap-4">
        <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
          <h2 className="text-xl font-bold mb-2">Gear up to get fit</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={DescoverMoreTopicimg1} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Clothing
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={DescoverMoreTopicimg2} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                Deals
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={DescoverMoreTopicimg3} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Equipment
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={DescoverMoreTopicimg4} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                 Trackers
              </h3>
            </button>
          </div>
          <div className="mt-">
            <Link
              to={""}
              className="text-[15px] font-medium text-blue-500 ml-2"
            >
              Discover more
            </Link>
          </div>
        </div>
        <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
          <h2 className="text-xl font-bold mb-2">Wireless Tech</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={WirelessTech1} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                HeadPhones
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={WirelessTech2} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                SmarPhones
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={WirelessTech3} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               Tablets
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={WirelessTech4} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                Watches
              </h3>
            </button>
          </div>
          <div className="mt-">
            <Link
              to={""}
              className="text-[15px] font-medium text-blue-500 ml-2"
            >
               Discover more
            </Link>
          </div>
        </div>
        <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
          <h2 className="text-xl font-bold mb-2">Have more fun with family</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={funwithfamily1} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                 Action Figures
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={funwithfamily2} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Outdoor Play Sets
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={funwithfamily3} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Pretend Play Toys
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={funwithfamily4} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                
                Learning Toys
              </h3>
            </button>
          </div>
          <div className="mt-">
            <Link
              to={""}
              className="text-[15px] font-medium text-blue-500 ml-2"
            >
              See more
            </Link>
          </div>
        </div>
        <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
          <h2 className="text-xl font-bold mb-2">Level up your PC here</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={PChereIMG1} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               Hard Drives
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={PChereIMG2} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                 Laptops
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={PChereIMG3} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                 Monitors
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={PChereIMG4} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                PCs
               
              </h3>
            </button>
          </div>
          <div className="mt-">
            <Link
              to={""}
              className="text-[15px] font-medium text-blue-500 ml-2"
            >
               Discover more
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default DescoverMoreTopic;
