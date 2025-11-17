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

const SeeMoreDiscover = () => {
  return (
    <>
      <div className="flex gap-4">
        <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
          <h2 className="text-xl font-bold mb-2">Most-loved travel essentials</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Aug/Backpack_1x._SY116_CB566100767_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Backpacks
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Aug/TravelBag_1x._SY116_CB566100767_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                Suitcases
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Aug/Accessories_1x._SY116_CB566100767_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Accessories
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Aug/Handbags_1x._SY116_CB566100767_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                 Handbags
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
          <h2 className="text-xl font-bold mb-2">Finds for Home</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/DskBTFQuadCards/Fuji_BTF_Quad_Cards_1x_Kitchen._SY116_CB558654384_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Kitchen
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/DskBTFQuadCards/Fuji_BTF_Quad_Cards_1x_Home_decor._SY116_CB558654384_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Home Decor
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/DskBTFQuadCards/Fuji_BTF_Quad_Cards_1x_Dining._SY116_CB558654384_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               Dining
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/DskBTFQuadCards/Fuji_BTF_Quad_Cards_1x_Smart_home._SY116_CB558654384_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                Smart Home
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
          <h2 className="text-xl font-bold mb-2">Home & Kitchen essentials</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAUOct2024/Coffee_Machine._SY116_CB545166645_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                 Coffee Machines
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAUOct2024/Multi-Cooker_1x._SY116_CB545166645_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Multi-Cookers
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAUOct2024/VaccumCleaner_1x._SY116_CB545166645_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                Vacuum Cleaner
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAUOct2024/Iron_1x._SY116_CB545166645_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                
                Iron and Steamer
              </h3>
            </button>
          </div>
          <div className="mt-">
            <Link
              to={""}
              className="text-[15px] font-medium text-blue-500 ml-2"
            >
              Shop more
            </Link>
          </div>
        </div>
        <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
          <h2 className="text-xl font-bold mb-2">Shop 4+ star gifts</h2>
          <div className=" flex flex-wrap justify-around py-4 ">
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HOL/GW/QuadCard/HS2/HOL24_4511_HS2_DQC_3-2_CML-under10_Dec_1H_1x_186x116._SY116_CB543686833_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               Under $10
              </h3>
            </button>
            <button className=" cursor-pointer ">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HOL/GW/QuadCard/HS2/HOL24_4512_HS2_DQC_3-2_CML-under25_Dec_1H_1x_186x116._SY116_CB543686833_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                 Under $25
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HOL/GW/QuadCard/HS2/HOL24_4513_HS2_DQC_3-2_CML-under50_Dec_1H_1x_186x116._SY116_CB543686833_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
               
                 Under $50
              </h3>
            </button>
            <button className=" cursor-pointer  mt-2">
              <img className="w-35 h-30" src={'https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HOL/GW/QuadCard/HS2/HOL24_4514_HS2_DQC_3-2_CML-under75_Dec_1H_1x_186x116._SY116_CB543686833_.jpg'} alt="" />
              <h3 className="text-left text-[14px] font-medium text-gray-700">
                {" "}
                Under $75
               
              </h3>
            </button>
          </div>
          <div className="mt-">
            <Link
              to={""}
              className="text-[15px] font-medium text-blue-500 ml-2"
            >
              Shop all
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SeeMoreDiscover;
