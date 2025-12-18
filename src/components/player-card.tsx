import React, { useRef } from "react";
import "./App.css";

interface Adat {
  player: string;
  handleKeyDown: (e: any) => void;
  setWord: (value: React.SetStateAction<string>) => void;
  value: string;
  valInput: string;
  setInput: (value: React.SetStateAction<string>) => void;
  exWord: string;
  error: boolean;
  isGameMaster: boolean
}

function Playercard({
  player,
  handleKeyDown,
  setWord,
  value,
  valInput,
  setInput,
  exWord,
  error,
  isGameMaster
}: Adat) {

  return (
    <div className="flex flex-col gap-4 max-w-min p-3 rounded-lg border-2 border-b-amber-900 bg-gray-500">
      <h2>{player}</h2>
      {isGameMaster ? (
        <>
          <label>add meg a kitalálandó szót</label>
          <input
            type="password"
            className={"border-3 border-violet-500"}
            value={valInput}
            onChange={(e) =>  setInput(e.target.value)}
          />
        </>
      ):(
      <>
        <label>adj meg egy betüt</label>

        <input
          type="text"
          maxLength={1}
          value={value}
          onKeyDown={handleKeyDown}
          className=" border-3 border-violet-500"
          onChange={(e) => setWord(e.target.value)}
        />
      </>
      )}

      <span>{error && exWord}</span>
    </div>
  );
}

export default Playercard;
