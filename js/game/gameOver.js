import Game from "../engine/game.js"
import Button from "./button.js"

class GameOver extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        let retry = new Button(525,150,100,20,"red", "Retry?");
        this.camera.target = retry;
        this.addGameObject(retry);
    }
    
}

export default GameOver