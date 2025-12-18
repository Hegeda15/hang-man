import React from 'react'

function Hangman({ hiba }: { hiba: number }) {
  return (
    <div className="relative h-[250px] w-[200px] mb-8">
      {/* Fix elemek: Az akasztófa váza (mindig látszik) */}

      {
        hiba>=1&&( <div className="absolute bottom-0 h-2 w-full bg-slate-200 rounded" /> ) /* Talp */
      }
      {
        hiba>=2&&( <div className="absolute bottom-0 left-[20px] h-full w-2 bg-slate-200" /> ) /* Oszlop */
      }
        {
        hiba>=3&&( <div className="absolute top-0 left-0 w-[150px] h-2 bg-slate-200" /> ) /* Felső gerenda */
        }
        {
        hiba>=4&&( <div className="absolute top-0 left-[117px] w-2 h-10 bg-slate-200" /> ) /* Kötél */
        }
       
      
     

      {/* Dinamikus elemek: Az ember részei */}
      <svg className="absolute top-0 left-0 w-full h-full">
        {/* 1. Hiba: Fej */}
        { hiba>=5&&(
          <circle cx="121" cy="55" r="15" stroke="white" strokeWidth="4" fill="none" />
        )}
        {/* 2. Hiba: Test */}
        {hiba>=6&& (
          <line x1="121" y1="70" x2="121" y2="130" stroke="white" strokeWidth="4" />
        )}
        {/* 3. Hiba: Bal kar */}
        { hiba>=7&&(
          <line x1="121" y1="85" x2="90" y2="110" stroke="white" strokeWidth="4" />
        )}
        {/* 4. Hiba: Jobb kar */}
        { hiba>=8&&(
          <line x1="121" y1="85" x2="152" y2="110" stroke="white" strokeWidth="4" />
        )}
        {/* 5. Hiba: Bal láb */}
        { hiba>=9&&(
          <line x1="121" y1="130" x2="95" y2="170" stroke="white" strokeWidth="4" />
        )}
        {/* 6. Hiba: Jobb láb */}
        { hiba>=10&&(
          <line x1="121" y1="130" x2="147" y2="170" stroke="white" strokeWidth="4" />
        )}
      </svg>
    </div>

  )
}

export default Hangman