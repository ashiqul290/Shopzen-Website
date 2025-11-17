import React from "react";
import imgGiftsFirst1 from "../assets/ShopGifteImg/HOL25-Peak_10595_HP_DQC_Gifts-by-Price_under10_V1_1x_186x116._SY116_CB797242024_.jpg";
import imgGiftsFirst2 from "../assets/ShopGifteImg/HOL25-Peak_10598_HP_DQC_Gifts-by-Price_under25_V1_1x_186x116._SY116_CB797581088_.jpg";
import imgGiftsFirst3 from "../assets/ShopGifteImg/HOL25-Peak_10601_HP_DQC_Gifts-by-Price_under50_V1_1x_186x116._SY116_CB797242024_.jpg";
import imgGiftsFirst4 from "../assets/ShopGifteImg/HOL25-Peak_10599_HP_DQC_Gifts-by-PriceDeals_V1_1x_186x116._SY116_CB797242024_.jpg";
import { Link } from "react-router";
import imgGiftsRecipient1 from "../assets/ShopGifteImg/Recipient/HOL24_4480_HS2_DQC_2-2_ShopbyRecipient_For-Him_Nov_1H_1x_186x116._SY116_CB543392481_.jpg";
import imgGiftsRecipient2 from "../assets/ShopGifteImg/Recipient/HOL24_4481_HS2_DQC_2-2_ShopbyRecipient_For-Her_Nov_1H_1x_186x116._SY116_CB543392481_.jpg";
import imgGiftsRecipient3 from "../assets/ShopGifteImg/Recipient/HOL24_4482_HS2_DQC_2-2_ShopbyRecipient_For-Kids_Nov_1H_1x_186x116._SY116_CB543392481_.jpg";
import imgGiftsRecipient4 from "../assets/ShopGifteImg/Recipient/HOL24_4483_HS2_DQC_2-2_ShopbyRecipient_For-Teens_Nov_1H_1x_186x116._SY116_CB543392481_.jpg";

import imgShopgaming from "../assets/ShopGifteImg/shopGaming/Fuji_Gaming_store_Dashboard_card_1x_EN._SY304_CB564799420_.jpg";

import imgEssntails1 from "../assets/ShopGifteImg/Essentials/Bedding_1x._SY116_CB563137408_.jpg";
import imgEssntails2 from "../assets/ShopGifteImg/Essentials/CleaningTool_1x._SY116_CB563137408_.jpg";
import imgEssntails3 from "../assets/ShopGifteImg/Essentials/HomeDecor_1x._SY116_CB563137408_.jpg";
import imgEssntails4 from "../assets/ShopGifteImg/Essentials/HomeStorage_1x._SY116_CB563137408_.jpg";

import ShopGiftsCategoryIMG1 from "../assets/ShopGifteImg/ShopGiftsCategory/HOL25-Peak_10615_HP_DQC_Gifting_FitnessFashion_V1_1x_186x116._SY116_CB797242024_.jpg";
import ShopGiftsCategoryIMG2 from "../assets/ShopGifteImg/ShopGiftsCategory/HOL25-Peak_10619_HP_DQC_Gifting_Home-Kitchen_V1_1x_186x116._SY116_CB797281968_.jpg";
import ShopGiftsCategoryIMG3 from "../assets/ShopGifteImg/ShopGiftsCategory/HOL25-Peak_10620_HP_DQC_Gifting_Electronics_V1_1x_186x116._SY116_CB797242024_.jpg";
import ShopGiftsCategoryIMG4 from "../assets/ShopGifteImg/ShopGiftsCategory/HOL25-Peak_10623_HP_DQC_Gifting_Toys_V1_1x_186x116._SY116_CB797242024_.jpg";

import GiftDealsIMg1 from "../assets/ShopGifteImg/GiftDealsIMg/HOL25-Peak_10779_HP_DQC_Deals_Holiday-Deals_Toys_under25_V1-1._SY116_CB797655272_.jpg";
import GiftDealsIMg2 from "../assets/ShopGifteImg/GiftDealsIMg/HOL25-Peak_10781_HP_DQC_Holiday-Deals_Fashion_under25_V1-1._SY116_CB797618536_.jpg";
import GiftDealsIMg3 from "../assets/ShopGifteImg/GiftDealsIMg/HOL25-Peak_10782_HP_DQC_Holiday-Deals_Electronics_under100_V1-1._SY116_CB797618536_.jpg";
import GiftDealsIMg4 from "../assets/ShopGifteImg/GiftDealsIMg/HOL25-Peak_10783_HP_DQC_Holiday-Deals_Home-Kitchen_under50_V1-1._SY116_CB797618536_.jpg";

import GiftguidesIMg from "../assets/ShopGifteImg/Gift guides IMg/Fuji_SingleImageCard_1x._SY304_CB797652893_.jpg";

import ShopFashionforless1 from "../assets/ShopGifteImg/Shop Fashion for less/DQC_APR_TBYB_W_BOTTOMS_1x._SY116_CB624172947_.jpg";
import ShopFashionforless2 from "../assets/ShopGifteImg/Shop Fashion for less/DQC_APR_TBYB_W_DRESSES_1x._SY116_CB623353881_.jpg";
import ShopFashionforless3 from "../assets/ShopGifteImg/Shop Fashion for less/DQC_APR_TBYB_W_SHOES_1x._SY116_CB624172947_.jpg";
import ShopFashionforless4 from "../assets/ShopGifteImg/Shop Fashion for less/DQC_APR_TBYB_W_TOPS_1x._SY116_CB623353881_.jpg";








const ShopGifts = () => {
  return (
    <>
     <div className="flex gap-4 relative z-40 top-[-300px] backdrop-blur">
       <div className="bg-white border border-gray-200 shadow-md px-2 py-5 w-90 h-113 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">Shop gifts by price</h2>
        <div className=" flex flex-wrap justify-around py-4 ">
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={imgGiftsFirst1} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Under $10
            </h3>
          </button>
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={imgGiftsFirst2} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Under $25
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={imgGiftsFirst3} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Under $50
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={imgGiftsFirst4} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              {" "}
              Deals
            </h3>
          </button>
        </div>
        <div className=" mt-4">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            Discover more for Holiday
          </Link>
        </div>
      </div>
      <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">Shop gifts by recipient</h2>
        <div className=" flex flex-wrap justify-around py-4 ">
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={imgGiftsRecipient1} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              For him
            </h3>
          </button>
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={imgGiftsRecipient2} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              For her
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={imgGiftsRecipient3} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              For kids
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={imgGiftsRecipient4} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              {" "}
              for teens
            </h3>
          </button>
        </div>
        <div className="mt-4">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            Shop all gifts
          </Link>
        </div>
      </div>
      <div className="bg-white border border-gray-200 shadow-md px-2 py-5 w-90 h-113 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">Get your game on</h2>
        <div className="  py-4 px-3 cursor-pointer">
          <img className="h-75" src={imgShopgaming} alt="" />
        </div>
        <div className=" mt-1">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            Shop gaming
          </Link>
        </div>
      </div>
      <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">
          Shop for your home essentials
        </h2>
        <div className=" flex flex-wrap justify-around py-4 ">
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={imgEssntails1} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
             Cleaning Tools
            </h3>
          </button>
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={imgEssntails2} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Home Storage
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={imgEssntails3} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Home Decor
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={imgEssntails4} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              {" "}
             Bedding
            </h3>
          </button>
        </div>
        <div className="mt-">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            Discover more in Home
          </Link>
        </div>
      </div>
     </div>
     
     <div className="flex gap-4 mt-[-290px]">
        <div className="bg-white border border-gray-200 shadow-md px-2 py-5 w-90 h-113 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">Shop gifts by category</h2>
        <div className=" flex flex-wrap justify-around py-4 ">
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={ShopGiftsCategoryIMG1} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Toys
            </h3>
          </button>
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={ShopGiftsCategoryIMG2} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Home & kitchen
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={ShopGiftsCategoryIMG3} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
             Electronics
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={ShopGiftsCategoryIMG4} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              {" "}
              Sports & outdoors
            </h3>
          </button>
        </div>
        <div className=" mt-4">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            Discover more for Holiday
          </Link>
        </div>
      </div>
      <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">Save more on deals</h2>
        <div className=" flex flex-wrap justify-around py-4 ">
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={GiftDealsIMg1} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Fashion
            </h3>
          </button>
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={GiftDealsIMg2} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Toys
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={GiftDealsIMg3} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Home & Kitchen
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={GiftDealsIMg4} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              {" "}
              Electonics
            </h3>
          </button>
        </div>
        <div className="mt-4">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            Shop all gifts
          </Link>
        </div>
      </div>
      <div className="bg-white border border-gray-200 shadow-md px-2 py-5 w-90 h-113 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">Shop holiday gift guides</h2>
        <div className="  py-4 px-3 cursor-pointer">
          <img className="h-75" src={GiftguidesIMg} alt="" />
        </div>
        <div className=" mt-1">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            Explore holiday gifts
          </Link>
        </div>
      </div>
      <div className="bg-white h-113 border border-gray-200 shadow-md px-2 py-5 w-90 rounded-lg overflow-hidden mt-4">
        <h2 className="text-2xl font-bold mb-2">
          Shop Fashion for less
        </h2>
        <div className=" flex flex-wrap justify-around py-4 ">
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={ShopFashionforless1} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
             Jeans under $50
            </h3>
          </button>
          <button className=" cursor-pointer ">
            <img className="w-35 h-30" src={ShopFashionforless2} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Tops under $25
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={ShopFashionforless3} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              Dresses under $30
            </h3>
          </button>
          <button className=" cursor-pointer  mt-2">
            <img className="w-35 h-30" src={ShopFashionforless4} alt="" />
            <h3 className="text-left text-[14px] font-medium text-gray-700">
              {" "}
             Shoes under $50
            </h3>
          </button>
        </div>
        <div className="mt-">
          <Link to={""} className="text-[15px] font-medium text-blue-500 ml-2">
            See all deals
          </Link>
        </div>
      </div>
     </div>
    </>
  );
};

export default ShopGifts;
