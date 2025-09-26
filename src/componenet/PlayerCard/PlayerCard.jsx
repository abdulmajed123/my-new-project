import React, { useState } from "react";
import userImg from "../../assets/user-1.png";
import reportImg from "../../assets/report-1.png";
const PlayerCard = ({
  player,
  setAvailableBalance,
  availableBalance,
  setPurchasePlayers,
  purchasePlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleSelected = (playerData) => {
    const playerPrice = parseInt(playerData.price);
    if (availableBalance <= playerPrice) {
      alert("Not Enough Coin!!");
      return;
    }
    setIsSelected(true);
    setAvailableBalance(availableBalance - playerPrice);
    setPurchasePlayers([...purchasePlayers, playerData]);
  };
  return (
    <div className="card bg-base-100  shadow-sm p-4">
      <figure>
        <img
          className="w-full h-[300px]"
          src={player.player_image}
          alt="Shoes"
        />
      </figure>
      <div className="mt-4">
        <div className="flex items-center">
          <img src={userImg} alt="" />
          <p className="font-bold">{player.player_name}</p>
        </div>
        <div className="flex justify-between items-center border-b-1 border-gray-300 py-2">
          <div className="flex items-center gap-2">
            <img className="w-[15px] h-[15px]" src={reportImg} alt="" />
            <p>{player.player_country}</p>
          </div>
          <button className="btn">{player.playing_role}</button>
        </div>
        <div className="flex justify-between items-center font-bold">
          <p>Rating</p>
          <p>{player.rating}</p>
        </div>
        <div className="flex justify-between items-center">
          <p className="font-bold">{player.batting_style}</p>
          <p className="text-gray-500">{player.bowling_style}</p>
        </div>
        <div className="flex justify-between items-center mt-3">
          <p className="font-bold">Price: ${player.price}</p>
          <button
            disabled={isSelected}
            onClick={() => {
              handleSelected(player);
            }}
            className="btn"
          >
            {isSelected === true ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
