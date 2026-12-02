import GameObject from "../engine/gameobject.js"

class BG extends GameObject
{
    constructor(x,y,w,h,img)
    {
        super(x,y);
        this.image = img;
        this.width = w;
        this.height = h;
    }
    
    draw(ctx)
    {
        
    }
}

export default BG


