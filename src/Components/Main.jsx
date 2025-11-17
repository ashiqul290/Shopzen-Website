import React from "react";
import ShopGifts from "./ShopGifts";
import Container from "./Container";
import TopPicksForBangladesh from "./TopPicksForBangladesh";
import PopularProducts from "./PopularProducts";
import DescoverMoreTopic from "./DescoverMoreTopic";
import HolidaySpecials from "./HolidaySpecials";
import BestSellersinComputersAccessories from "./BestSellersinComputers&Accessories";
import BestSellersinBooks from "./BestSellersinBooks";
import PopularproductsinWirelessinternationally from "./PopularproductsinWirelessinternationally";
import SeeMoreDiscover from "./SeeMoreDiscover";
import CustomerBrosingHistory from "./CustomerBrosingHistory";

const Main = () => {
  return (
    <>
      <Container>
        <ShopGifts />
        <TopPicksForBangladesh />
        <PopularProducts />
        <DescoverMoreTopic />
        <HolidaySpecials />
        <BestSellersinComputersAccessories />
        <PopularproductsinWirelessinternationally />
        <SeeMoreDiscover />
        <BestSellersinBooks />
        <CustomerBrosingHistory />
      </Container>
    </>
  );
};

export default Main;
