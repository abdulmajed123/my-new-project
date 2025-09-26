import React, { use } from "react";
import PlayerCard from "../PlayerCard/PlayerCard";
const availablePlayers = ({
  playerPromise,
  setAvailableBalance,
  availableBalance,
  setPurchasePlayers,
  purchasePlayers,
}) => {
  const playerData = use(playerPromise);

  return (
    <div className="max-w-[1200px] mx-auto mt-5 mb-5 grid grid-cols-1 md:grid-cols-3 gap-5 ">
      {playerData.map((player) => (
        <PlayerCard
          setPurchasePlayers={setPurchasePlayers}
          purchasePlayers={purchasePlayers}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          player={player}
        ></PlayerCard>
      ))}
    </div>
  );
};

export default availablePlayers;
