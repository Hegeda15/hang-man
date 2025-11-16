import {  useRef, useState } from "react";
import Playercard from "./components/player-card";
import "./App.css";

interface GamePlan {
  winner: boolean;
  player: 1 | 0;
}

function App() {
  const [word, setWord] = useState("");
  const [word2, setWord2] = useState("");

  const [guessd, setGuessd] = useState("");
  const [guessd2, setGuessd2] = useState("");

  const [input, setInput] = useState("");
  const [input2, setInput2] = useState("");

  const [exWord, setExWord] = useState("");
  const [showErr, setShowErr] = useState(true);
  const tipp = useRef<string[]>([]);

  const GuessedWordClick = () => {
    setGuessd(input);
    setInput("");
  };
  const GuessedWordClickP2 = () => {
    
    setGuessd2(input);
    setInput2("");
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (!tipp.current.includes(word) && isNaN(Number(word))) {
        tipp.current.push(word);
      } else {
        /**
          Hibaüzenet beállitása
         */
        setExWord(`${word} nem jó probáld újra!`);
        setShowErr(true);

        setTimeout(() => {
          setShowErr(false);
        }, 2000);
      }
      console.log(tipp.current);
      setWord("");
    }
  };
  const handleKeyDownP2 = (e) => {
    if (e.key === "Enter") {
      if (!tipp.current.includes(word) && isNaN(Number(word))) {
        tipp.current.push(word);
      } else {
        /**
          Hibaüzenet beállitása
         */
        setExWord(`${word} nem jó probáld újra!`);
        setShowErr(true);

        setTimeout(() => {
          setShowErr(false);
        }, 2000);
      }
      console.log(tipp.current);
      setWord2("");
    }
  };
  return (
    <>
      <div className="flex flex-col gap-2">
        <div className="flex gap-4 "> 
          <Playercard
            player="1 játékos"
            valInput={input}
            value={word}
            handleKeyDown={handleKeyDown}
            setWord={setWord}
            setInput={setInput}
            exWord={exWord}
            error={showErr}
            isGameMaster={true}
          />
          <Playercard
            player="2 játékos"
            valInput={input2}
            value={word2}
            handleKeyDown={handleKeyDownP2}
            setWord={setWord2}
            setInput={setInput2}
            exWord={exWord}
            error={showErr}
            isGameMaster={false}
          />
        </div>
        <div className="flex flex-col gap-2 rounded-md border-2 p-4">
          <span>Tippelt Betük:</span>
          <div className="flex gap-2">
            {tipp.current.map((x) => (
              <p className="flex">{x}</p>
            ))}
          </div>
        </div>
        <div className="flex gap-3 ">
          {[...guessd].map((x) => (
            <div className="border-b border-b-red-300 w-min">
              <h1 className={x === "c" ? "gap-2" : "invisible"}>{x}</h1>
            </div>
          ))}
        </div>

        <button onClick={GuessedWordClick}>megadás</button>
      </div>
    </>
  );
}

export default App;
