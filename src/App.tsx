import { useRef, useState } from "react";
import type { GameState } from "./logic/gameplan";
import Hangman from "./components/hangman";

interface States {
  isGameMaster: boolean;
}

function App() {
  const [game, setGame] = useState<GameState | null>(null);
  const [guessedWord, setGuessedWord] = useState<string>("");
  const [displaxayWord, setDisplayWord] = useState<string>("");
  const [states, setStates] = useState<States>({
    isGameMaster: true,
  })
  const [keysPressed, setKeysPressed] = useState<string[]>([]);
  const hibaSzamlalo = keysPressed.filter(
    (k) => !displaxayWord.toLowerCase().includes(k.toLowerCase())
  ).length;
  const rows = [
    "qwertzuiopőú".split(""),
    "asdfghjkléáű".split(""),
    "íyxcvbnm".split("")
  ];

  


  return (
    <div className="flex flex-col items-center  min-h-screen w-screen bg-slate-800 p-4">

      {/* 1. KITALÁLANDÓ SZÓ - Rugalmas szélesség, hogy ne lógjon ki mobilom se */}
      <div className="bg-red-400 flex flex-wrap  gap-2 mb-12 ">
        {[...displaxayWord].map((x, index) => (
          <div
            key={index} // Mindig a legkülső elemre rakjuk a key-t a mapen belül
            className={`w-8 h-10 text-center text-2xl font-bold flex items-end justify-center ${x !== " " ? "border-b-4 border-amber-300" : "w-4"
              }`}
          >
            {/* A betű láthatatlan marad, de a helyet foglalja */}
            <span className="text-transparent select-none">{x !== " " ? x : "\u00A0"}</span>
          </div>
        ))}
      </div>

      {/* AKASZTOFA */}
     {/* HIBA MEGJELENÍTÉSE */}
      <div className="text-white text-xl mb-4">
       {
        hibaSzamlalo<11 ? `Hibák száma: ${hibaSzamlalo}/10` :  `Vesztettél! A szó: ${displaxayWord}`
       }
      </div>
      <Hangman hiba={hibaSzamlalo} />

      {/* 2. INPUT ÉS GOMB - Képernyő mértani közepe */}
      <div className={!states.isGameMaster ? "hidden" : "flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"} >
        <input
          className="w-full bg-slate-900 text-white border-2 border-violet-500 rounded-lg px-4 py-3 outline-none focus:ring-2 ring-violet-400 transition-shadow"
          type="text"
          value={guessedWord}
          onChange={(e) => setGuessedWord(e.target.value)}
          placeholder="Írj ide..."
        />
        <button
          onClick={() => {
            setDisplayWord(guessedWord);
            setGuessedWord("");
            setStates({ ...states, isGameMaster: false });
          }}
          className="w-full sm:w-auto bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 rounded-lg font-bold shadow-lg active:scale-95 transition-all whitespace-nowrap"
        >
          Guess
        </button>
      </div>

      {/* 3. BILLENTYŰZET - Csak ha nem GameMaster */}
      <div className={`${states.isGameMaster ? "hidden" : "fixed bottom-0 left-0 w-full pb-8 pt-12 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"}`}>
        <div className="flex flex-col items-center gap-2 px-2">
          {rows.map((row, i) => (
            <div key={i} className="flex gap-1.5 justify-center">
              {row.map((k) => (
                <button
                  key={k}
                  disabled={keysPressed.includes(k)}
                  onClick={() => {
                    setKeysPressed((prev) => {
                      const next = [...prev, k];
                      console.log(next); // Itt látni fogod
                      return next;
                    });


                  }}
                  className={`
      w-9 h-12 md:w-12 md:h-14 
      text-white font-bold rounded-lg uppercase transition-all
      
      
      ${!keysPressed.includes(k)
                      ? "bg-slate-700 hover:bg-slate-600 shadow-[0_4px_0_0_#1e293b] active:shadow-none active:translate-y-1"
                      : "bg-slate-900 opacity-40 cursor-not-allowed shadow-none translate-y-1"
                    }
    `}
                >
                  {k}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default App;
