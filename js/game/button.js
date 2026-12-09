import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Level from "./level.js"

class Button extends GameObject
{
    constructor(x,y,w,h,color,text)
    {
        super(x,y);
        this.width = w;
        this.height = h;
        this.color = color;
        this.text = text;
        this.addComponent(new Renderer(w,h));
        this.handler = this.click.bind(this);
        
        document.addEventListener('click', this.handler, false);
    }
    
    draw(ctx)
    {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.game.camera.x + this.x,this.game.camera.y + this.y, this.width, this.height );
        ctx.textAlign = "center";
        ctx.font = "20px serif";
        ctx.fillStyle = "white";
        ctx.fillText(this.text, this.game.camera.x + this.x + this.width/2, this.game.camera.y + this.y + 15);
    }
    
    click(event)
    {
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.width;
        let height = this.height;
        let clientX = event.x - rect.left;
        let clientY = event.y - rect.top;

        if (clientX > this.x && clientX <= this.x + width && clientY > this.y && clientY < this.y + height)
        {
            if(this.text === "Start")
            {
                let level = new Level(this.game.canvas.id);
                level.start();
                document.removeEventListener("click", this.handler, false);
            }
            if(this.text === "Pause")
            {
                this.game.pauseGame();
            }
            if(this.text === "Retry?")
            {
                let level = new Level(this.game.canvas.id);
                document.removeEventListener("click", this.handler, false);
                level.start();
            }

        }    
    }
    
}


export default Button

