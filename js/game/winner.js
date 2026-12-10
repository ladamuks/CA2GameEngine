import Game from "../engine/game.js"


class Winner extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
    }
    
    draw(ctx)
    {
        ctx.fillStyle = 'black';
        ctx.fillRect(0,0,this.canvas.width, this.canvas.height);
        
        ctx.font = '50px TIMES NEW ROMAN';
        ctx.fillStyle = 'red';
        ctx.textAlign = 'center';
        ctx.fillText('YOU WIN!', this.canvas.width/2, this.canvas.height/2);
    }
    
}

export default Winner

