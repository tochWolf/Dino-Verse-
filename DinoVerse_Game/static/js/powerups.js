class Powerups{
 constructor(){this.items=[];this.active={};this.spawn=8}
 reset(){this.items=[];this.active={};this.spawn=7}
 update(dt,speed){this.spawn-=dt;if(this.spawn<=0){this.items.push({x:1040,y:235+Math.random()*35,type:["🛡️","🧲","💎","⚡"][Math.floor(Math.random()*4)]});this.spawn=9+Math.random()*8}this.items.forEach(i=>i.x-=speed*dt);this.items=this.items.filter(i=>i.x>-40);Object.keys(this.active).forEach(k=>{this.active[k]-=dt;if(this.active[k]<=0)delete this.active[k]})}
 draw(ctx){this.items.forEach(i=>{ctx.font="30px serif";ctx.fillText(i.type,i.x,i.y)})}
 collect(box){const idx=this.items.findIndex(i=>box.x<i.x+28&&box.x+box.w>i.x&&box.y<i.y+25&&box.y+box.h>i.y-25);if(idx<0)return null;const item=this.items.splice(idx,1)[0];const key={"🛡️":"shield","🧲":"magnet","💎":"double","⚡":"boost"}[item.type];this.active[key]=key==="shield"?1:7;return key}
}
