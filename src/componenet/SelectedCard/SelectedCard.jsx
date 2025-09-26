import React from "react";

const SelectedCard = ({ player }) => {
  console.log(player);
  return (
    <div className="border-1 border-gray-300 rounded-2xl flex justify-between items-center p-3 mt-10">
      <div className="flex items-center gap-3">
        <img
          className="w-[100px] h-[100px] rounded-2xl"
          src="https://i.ibb.co.com/hxN1Sfhc/1696748634550-Shakib-Al-Hasan.jpg"
          alt=""
        />
        <div>
          <p className="font-bold">Darrell Steward</p>
          <p className="text-gray-500">Left-Hand-Bat</p>
        </div>
      </div>
      <div>
        <img src="https://i.ibb.co.com/23n7ChpR/Vector-1.png" alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;
