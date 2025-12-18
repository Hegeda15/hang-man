interface GameMasterData {
    score: number;
    name: string;

}
interface PlayerData {
    score: number;
    name: string;
}


export interface GameState {
    P1: GameMasterData;
    P2: PlayerData;
    isGameOver: boolean;
    isWin: boolean;

}



//játékmester logikája
export const GameMAsterSetWord = () => {

}


//játékos logikája



//játék állapota



