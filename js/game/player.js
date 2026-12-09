import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Input from "../engine/input.js"
import Physics from "../engine/physics.js"
import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectile.js"
import GameOver from "./gameOver.js"
import {Images, AudioFiles} from "../engine/resources.js"

class Player extends GameObject
{
    constructor(x, y, img = null)
    {
        super(x, y);
        this.addComponent(new Renderer('blue', 35, 50, img));
        this.addComponent(new Input());
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0}));
        this.direction = -1;
        
        this.isOnPlatform = false;
        this.jumpForce = 300;
        this.isJumping = false;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        
        this.lives = 3;
        this.score = 0;
        this.tag = "player";
        this.lastStart = {x:x, y:y};
        
        this.fireCooldown = 0.5;
        this.fireCount = 0;
    }
    
    update(deltaTime)
    {
        this.fireCount -= deltaTime;
        let input = this.getComponent(Input);
        let physics = this.getComponent(Physics);
        let renderer = this.getComponent(Renderer);
        if(input.isKeyDown("ArrowLeft"))
        {
            physics.velocity.x = -150;
            this.direction = 1;
        }
        else if(input.isKeyDown("ArrowRight"))
        {
            physics.velocity.x = 150;
            this.direction = -1;
        }
        else
        {
            physics.velocity.x = 0;
        }
        
        if(input.isKeyDown("Enter"))
        {
            this.fire();
        }
        
        if(input.isKeyDown("Space") && this.isOnPlatform)
        {
            this.startJump();
        }
        if(this.isJumping)
        {
            this.updateJump(deltaTime);
        }
        
        let platforms = this.game.gameObjects.filter((obj) => obj.tag === "platform");
        for(const p of platforms)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                if(!this.isJumping)
                {
                    physics.velocity.y = 0;
                    physics.acceleration.y = 0;
                    this.y = p.y - renderer.height;
                    this.isOnPlatform = true;
                }
            }
        }
        
        if(this.y > this.game.canvas.height && this.lives > 0)
        {
            this.lives--;
            this.x = this.lastStart.x;
            this.y = this.lastStart.y;
        }
        if(this.lives <= 0 && !this.game.isGameOver)
        {
            this.game.gameOver();
            this.game.isRunning = false;
            let gameOver = new GameOver(this.game.canvas.id);
            gameOver.start();
        }
    
        this.checkCollectible();
        super.update(deltaTime);
    }
    
    fire()
    {
        if(this.fireCount <= 0)
        {
            //AudioFiles.fire.loop = true;
            //AudioFiles.fire.play();
            let rend = this.getComponent(Renderer);
            let x = this.x + rend.width/2;
            let y = this.y + rend.width/2;
            let p = new Projectile(x,y, this.direction*-1, 25,10, Images.projectile);
            this.game.addGameObject(p);
            this.fireCount = this.fireCooldown;
        }
    }
    
    checkCollectible()
    {
        const physics = this.getComponent(Physics);
        let collectibles = this.game.gameObjects.filter(obj => obj.tag === "collectible");
        for(const c of collectibles)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                if(physics.isColliding(c.getComponent(Physics)))
                {
                    let ps = new ParticleSystem(c.x, c.y, 'red', 20, 1, 0.5);
                    this.game.addGameObject(ps);
                    this.score += 1;
                    console.log(this.score);
                    this.game.removeGameObject(c);
                }
            }
        }
    }
    
    checkHouse()
    {
       const physics = this.getComponent(Physics);
        let houses = this.game.gameObjects.filter(obj => obj.tag === "house");
        for(const h of houses)
        {
            if(physics.isColliding(h.getComponent(Physics)))
            {
                if(physics.isColliding(h.getComponent(Physics)))
                {
                    let ps = new ParticleSystem(h.x, h.y, 'red', 20, 1, 0.5);
                    this.game.addGameObject(ps);
                }
                if(this.score >= 5)
                {
                    this.game.win();
                    this.ifWon();
                }
                else
                {
                    alert("You need more Presents!");
                }
            }
        } 
    }
    
    startJump()
    {
        if(this.isOnPlatform)
        {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
        }
    }
    
    updateJump(deltaTime)
    {
        this.jumpTimer -= deltaTime;
        if(this.jumpTimer < 0 || this.getComponent(Physics).velocity.y > 0)
        {
            this.isJumping = false;
        }
    }
    
    collideWithEnemy()
    {
        this.lives--;
        this.x = this.lastStart.x;
        this.y = this.lastStart.y;
    }
    
    setCheckpoint(lastpoint)
    {
        this.lastStart = lastpoint;
    }
    
    ifWon()
    {
        this.game.isWin();
        this.game.isRunning = false;
        let winner = new Winner(this.game.canvas.id);
        winner.start();
    }
}

export default Player
