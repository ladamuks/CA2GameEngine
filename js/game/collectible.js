import GameObject from "../engine/gameObject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"

class Collectible extends GameObject
{
    constructor(x, y, w, h, color, img)
    {
        super(x,y);
        this.addComponent(new Renderer(color, w, h, img));
        this.addComponent(new Physics({x:0, y:-40},{x:0, y:0}, {x:0, y:0}));
        this.tag = "collectible";
        
        this.timer = 0;
        this.moveTime = 1;
    }
    
    update(deltaTime)
    {
        this.timer += deltaTime;
        if(this.timer > this.moveTime)
        {
            const physics = this.getComponent(Physics);
            physics.velocity.y *= -1;
            this.timer = 0;
        }
        super.update(deltaTime);
    }
}

export default Collectible