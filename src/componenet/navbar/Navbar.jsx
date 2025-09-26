import React from "react";
import navImg from "../../assets/logo.png";
import coinImg from "../../assets/coin.png";
const Navbar = ({ availableBalance }) => {
  return (
    <div className="navbar bg-base-100 shadow-sm max-w-[1200px] mx-auto">
      <div className="flex-1">
        <a className=" text-xl">
          <img className="w-[50px] h-[50px]" src={navImg} alt="" />
        </a>
      </div>
      <div className="flex justify-between items-center"></div>
      <span className="mr-2">{availableBalance}</span>
      <span className="mr-2 text-xl font-bold">coin</span>
      <img className="w-[20px] h-[20px]" src={coinImg} alt="" />
    </div>
  );
};

export default Navbar;
