import { Suspense, useState } from "react";
import "./App.css";

import AvailablePlayers from "./componenet/availablePleyers/availablePlayers";
import Navbar from "./componenet/navbar/Navbar";
import SelectedPlayers from "./componenet/SelectedPlayers/SelectedPlayers";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
};

const playerPromise = fetchPlayers();
function App() {
  const [toggle, setToggle] = useState(false);
  const [availableBalance, setAvailableBalance] = useState(6000000);
  const [purchasePlayers, setPurchasePlayers] = useState([]);

  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>

      <div className="max-w-[1200px] mx-auto mt-16 flex justify-between items-center p-4">
        <h1 className=" text-2xl font-bold">Available Players</h1>
        <div className="">
          <button
            onClick={() => setToggle(true)}
            className={`py-3 px-5 border-1 border-gray-400 rounded-l-2xl bo  border-r-0 font-bold ${
              toggle === true ? "bg-[#e7fe29]" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`py-3 px-5 border-1  border-gray-400 font-bold rounded-r-2xl border-l-0 text-gray-500 ${
              toggle === false ? "bg-[#e7fe29]" : ""
            }`}
          >
            Selected <span> (0)</span>
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl "></span>
          }
        >
          <AvailablePlayers
            purchasePlayers={purchasePlayers}
            setPurchasePlayers={setPurchasePlayers}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            playerPromise={playerPromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers purchasePlayers={purchasePlayers}></SelectedPlayers>
      )}
    </>
  );
}

export default App;
