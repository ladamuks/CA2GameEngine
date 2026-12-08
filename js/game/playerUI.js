import GameObject from "../engine/gameobject.js"
import UI from "../engine/ui.js"

class PlayerUI extends GameObject
{
    constructor(x,y)
    {
        super(x,y);
        this.uiComp = new UI("Lives: 3", x, y);
        this.addComponent(this.uiComp);
    }
    update(deltaTime)
    {
        let player = this.game.gameObjects.filter(obj => obj.tag === "player")[0];
        this.uiComp.setText("Lives: " + player.lives + " " + "Presents Collected: " + player.score);
        super.update(deltaTime);
    }
}

export default PlayerUI