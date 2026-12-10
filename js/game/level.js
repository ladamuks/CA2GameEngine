import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Collectible from "./collectible.js"
import Enemy from "./enemy.js"
import Checkpoint from "./checkpoint.js"
import {Images, AudioFiles} from "../engine/resources.js"
import PlayerUI from "./playerUI.js"
import Button from "./button.js"
import BG from "./background.js"
import HouseFinish from "./houseFinish.js"

class Level extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        let bg = new BG(0, 0, this.canvas.width, this.canvas.height, Images.background);
        this.addGameObject(bg);
        this.player = new Player(0,400, Images.player);
        let bottom = this.canvas.height;
        
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0,this.canvas.height, 3000, this.canvas.height);
        
        let pauseButton = new Button(this.canvas.width-120,10,100,20,"red","Pause");
        this.addGameObject(pauseButton);
        
        let platforms = [new Platform(-200, bottom-20, 400, 20, 'brown', Images.tile),
                        new Platform(210, bottom-100, 130, 20, 'brown', Images.tile),
                        new Platform(1000, bottom-350, 130, 20, 'brown', Images.tile),
                        new Platform(1200, bottom-450, 130, 20, 'brown', Images.tile),
                        new Platform(1400, bottom-300, 130, 20, 'brown', Images.tile),
                        new Platform(450, bottom-200, 200, 20, 'brown', Images.tile),
                        new Platform(750, bottom-250, 150, 20, 'brown', Images.tile),
                        new Platform(520, bottom-375, 130, 20, 'brown', Images.tile),
                        new Platform(100, bottom-400, 300, 20, 'brown', Images.tile),
                        new Platform(350, bottom-20, 600, 20, 'brown', Images.tile),
                        new Platform(1100, bottom-70, 150, 20, 'brown', Images.tile),
                        new Platform(1500, bottom-100, 150, 20, 'brown', Images.tile),
                        new Platform(1350, bottom-85, 50, 20, 'brown', Images.tile),
                        new Platform(1800, bottom-130, 600, 20, 'brown', Images.tile),
                        new Platform(2850, bottom-300, 120, 20, 'brown', Images.tile),
                        new Platform(2600, bottom-400, 50, 20, 'brown', Images.tile),
                        new Platform(2300, bottom-500, 150, 20, 'brown', Images.tile),
                        new Platform(1800, bottom-400, 300, 20, 'brown', Images.tile),
                        new Platform(2550, bottom-180, 400, 20, 'brown', Images.tile)];    
        for(const p of platforms)
        {
            this.addGameObject(p);
        }
        
        let collectibles = [new Collectible(150, bottom-430, 30, 30, 'red', Images.collectible),
                            new Collectible(820, bottom-280, 30, 30, 'red', Images.collectible),
                            new Collectible(1360, bottom-115, 30, 30, 'red', Images.collectible),
                            new Collectible(2610, bottom-425, 30, 30, 'red', Images.collectible),
                            new Collectible(800, bottom-50, 30, 30, 'red', Images.collectible)];
        for(const c of collectibles)
        {
            this.addGameObject(c);
        }
                        
        let houses = [new HouseFinish(1900, bottom-480,100,100,Images.house)];
        for(const h of houses)
        {
            this.addGameObject(h);
        }
        
        let enemies = [new Enemy(600, bottom-50, 35, 50, Images.enemy, 150),
                       new Enemy(1100, bottom-120, 35, 50, Images.enemy, 100),
                       new Enemy(1900, bottom-180, 35, 50, Images.enemy, 100),
                       new Enemy(2700, bottom-230, 35, 50, Images.enemy, 100),
                       new Enemy(1900, bottom-450, 35, 50, Images.enemy, 100),
                       new Enemy(200, bottom-400, 35, 50, Images.enemy, 150)];
        for(const e of enemies)
        {
            this.addGameObject(e);
        }
        

        this.addGameObject(new Checkpoint(1200, bottom-120, 20, 50, Images.checkpoint));
        this.addGameObject(new PlayerUI(10,10));
        this.addGameObject(this.player);
        this.startMusic();
    }
    
    startMusic()
    {
        AudioFiles.backgroundm.loop = true;
        AudioFiles.backgroundm.play();
    }
}


export default Level