import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"

class HouseFinish extends GameObject
{
    constructor(x,y,w,h,img)
    {
        super(x,y);
        this.tag = "house";
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer('white', w, h, img));
    }
}

export default HouseFinish

