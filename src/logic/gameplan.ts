import type { BlobOptions } from "buffer";
import { useState } from "react";
interface PlayerDAta{
    name: string
    score:number


}

export const UsePlayerLogic=()=>{
    const [player,setPlayer]= useState<PlayerDAta[]>([{
        name:"P1",score:0
    },
    {
        name:"P2",score:0
    }

    
])
        
    
}

export function Win:boolean(){


    return false;
}



const Score=()=>{
   
}

