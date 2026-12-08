import Game from "../engine/game.js"
import Button from "./button.js"

class Menu extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        let strt = new Button(525,150,100,20,"red", "Start");
        this.camera.target = strt;
        this.addGameObject(strt);
    }
}

export default Menu


