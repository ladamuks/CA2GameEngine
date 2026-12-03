import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"

class Checkpoint extends GameObject
{
    constructor(x,y,w,h,img)
    {
        super(x,y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer("gold", w, h, img));
    }
    
    update(deltaTime)
    {
        let physics = this.getComponent(Physics);
        let player = this.game.gameObjects.filter(obj => obj.tag === "player")[0];
        
        if(physics.isColliding(player.getComponent(Physics)))
        {
            player.setCheckpoint({x:this.x, y:this.y});
            this.getComponent(Renderer).image.src = "./resources/images/checkpoint/checkpoint.png";
        }
    }
}

export default Checkpoint