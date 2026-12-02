import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import Projectile from "./projectile.js"

class Enemy extends GameObject
{
    constructor(x,y,w,h,img,maxDistance)
    {
        super(x,y);
        this.tag = "enemy";
        this.addComponent(new Physics({x:50, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer("red", w, h, img));
        this.direction = 1;
        this.maxDistance = maxDistance;
        this.distanceTravelled = 0;
        this.health = 3;
    }
    
    update(deltaTime)
    {
        let phy = this.getComponent(Physics);
        
        if(this.distanceTravelled < this.maxDistance)
        {
            this.distanceTravelled += Math.abs(phy.velocity.x) * deltaTime;
        }
        else
        {
            this.direction *=-1;
            phy.velocity.x *=-1;
            this.distanceTravelled = 0;
        }
        
        let platforms = this.game.gameObjects.filter(obj => obj.tag === "platform"); 
        for(let p of platforms)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
                phy.velocity.y = 0;
                phy.acceleration.y = 0;
                this.y = p.y - this.getComponent(Renderer).height;
            }
        }
        
        let player = this.game.gameObjects.filter(obj => obj.tag === "player")[0];
        if(phy.isColliding(player.getComponent(Physics)))
        {
            player.collideWithEnemy();
        }
        
        let projectiles = this.game.gameObjects.filter(obj => obj.tag === "projectile");
        for(let p of projectiles)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
                this.game.removeGameObject(p);
                this.health--;
                if(this.health <= 0)
                {
                    this.game.removeGameObject(this);
                }
            }
        }
        super.update(deltaTime);
    }
}

export default Enemy;


