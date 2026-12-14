class ObstacleManager{
 constructor(){this.items=[];this.timer=1}
 reset(){this.items=[];this.timer=.9}
 update(dt,speed,world){this.timer-=dt;if(this.timer<=0){const flying=Math.random()<.22;const type=flying?world.flyers[Math.floor(Math.random()*world.flyers.length)]:world.obstacles[Math.floor(Math.random()*world.obstacles.length)];this.items.push({x:1050,y:flying?235:0,w:flying?48:42,h:flying?38:48,type,flying,phase:Math.random()*6});this.timer=Math.max(.62,1.45-Math.min(0.7,speed/900)+Math.random()*.65)}
 for(const o of this.items){o.x-=speed*dt;o.phase+=dt*4;if(o.flying)o.y=225+Math.sin(o.phase)*17}this.items=this.items.filter(o=>o.x>-90)}
 draw(ctx,ground){for(const o of this.items){ctx.font=(o.flying?'36':'40')+'px serif';ctx.textAlign='center';ctx.fillText(o.type,o.x,o.flying?o.y+30:ground+2)}}
 collides(box){return this.items.some(o=>{const b={x:o.x+8,y:o.flying?o.y+6:270,w:o.w-12,h:o.flying?o.h-8:40};return box.x<b.x+b.w&&box.x+box.w>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y})}
}
