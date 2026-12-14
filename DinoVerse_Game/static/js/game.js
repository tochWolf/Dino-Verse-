const canvas=document.getElementById("gameCanvas"),ctx=canvas.getContext("2d");
let game={running:false,paused:false,over:false,world:WORLDS[0],score:0,coins:0,best:+localStorage.dinoBest||0,totalCoins:+localStorage.dinoCoins||0,speed:330,health:3,last:0,elapsed:0,shake:0,jumps:0};
const player=new Player(),obstacles=new ObstacleManager(),powerups=new Powerups();
const ground=330;
function startGame(world=game.world){game.world=world;game.score=0;game.coins=0;game.speed=330;game.health=3;game.elapsed=0;game.shake=0;game.over=false;game.paused=false;player.y=ground-player.h;player.vy=0;player.grounded=true;player.shield=0;player.invuln=0;obstacles.reset();powerups.reset();game.running=true;document.getElementById("gameOverlay").classList.add("hidden");document.getElementById("worldTitle").textContent=world.name+" // "+world.subtitle;game.last=performance.now();requestAnimationFrame(loop)}
function loop(now){if(!game.running)return;const dt=Math.min((now-game.last)/1000,.035);game.last=now;if(!game.paused&&!game.over)update(dt);draw();if(game.running)requestAnimationFrame(loop)}
function update(dt){game.elapsed+=dt;game.speed=Math.min(680,330+game.elapsed*5.2);game.score+=dt*game.speed*.055;player.update(dt,ground,game.world.id==="moon"?1050:1500);obstacles.update(dt,game.speed,game.world);powerups.update(dt,game.speed);
 const box=player.bounds();if(powerups.collect(box)){const active=powerups.active;if(active.shield)player.shield=1;if(active.boost)game.speed*=1.18}
 if(powerups.active.magnet){game.coins+=dt*1.5}
 if(obstacles.collides(box)&&player.invuln<=0){if(player.shield){player.shield=0;delete powerups.active.shield;player.invuln=1.1}else{game.health--;player.invuln=1.25;game.shake=12;if(game.health<=0)finishGame()}}
 // Coins are generated as floating energy tokens.
 if(!game.coinItem&&Math.random()<.035)game.coinItem={x:1030,y:205+Math.random()*65};
 if(game.coinItem){game.coinItem.x-=game.speed*dt;if(box.x<game.coinItem.x+22&&box.x+box.w>game.coinItem.x&&box.y<game.coinItem.y+22&&box.y+box.h>game.coinItem.y){game.coins++;game.totalCoins++;game.coinItem=null;localStorage.dinoCoins=game.totalCoins}else if(game.coinItem.x<-30)game.coinItem=null}
 updateHud()}
function updateHud(){document.getElementById("score").textContent=Math.floor(game.score);document.getElementById("best").textContent=game.best;document.getElementById("coins").textContent=game.coins;document.getElementById("shieldHud").textContent=player.shield?"ACTIVE":"—"}
function draw(){const w=canvas.width,h=canvas.height,world=game.world;ctx.save();if(game.shake>0){ctx.translate((Math.random()-.5)*game.shake,(Math.random()-.5)*game.shake);game.shake*=.82}
 const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,world.sky[0]);grad.addColorStop(1,world.sky[1]);ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 // stars / distant planet
 if(world.id==="moon"||world.id==="cyber"){ctx.fillStyle="#ffffff99";for(let i=0;i<45;i++){const x=(i*173+game.elapsed*8)%w,y=(i*67)%210;ctx.fillRect(x,y,2,2)}}
 ctx.globalAlpha=.22;ctx.fillStyle=world.accent;for(let i=0;i<7;i++){let x=(i*190-game.elapsed*game.speed*.13)%(w+180);if(x<0)x+=w+180;ctx.beginPath();ctx.arc(x,220-(i%3)*22,45+(i%2)*25,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 // background silhouettes
 for(let i=0;i<12;i++){let x=(i*105-game.elapsed*game.speed*.28)%(w+120);if(x<0)x+=w+120;ctx.fillStyle=world.id==="earth"?"#174c49":world.id==="mars"?"#773e3b":"#25304b";ctx.fillRect(x,260,18,70);ctx.beginPath();ctx.arc(x+9,258,28,0,Math.PI*2);ctx.fill()}
 ctx.fillStyle=world.ground;ctx.fillRect(0,ground,w,h-ground);ctx.fillStyle=world.accent;ctx.globalAlpha=.35;ctx.fillRect(0,ground,w,3);ctx.globalAlpha=1;
 // scrolling ground marks
 ctx.strokeStyle="#ffffff22";ctx.lineWidth=2;for(let i=0;i<22;i++){let x=(i*58-game.elapsed*game.speed)%(w+60);if(x<0)x+=w+60;ctx.beginPath();ctx.moveTo(x,ground+22);ctx.lineTo(x-20,ground+22);ctx.stroke()}
 obstacles.draw(ctx,ground);powerups.draw(ctx);if(game.coinItem){ctx.font="27px serif";ctx.fillText("🪙",game.coinItem.x,game.coinItem.y)}
 player.draw(ctx);
 ctx.fillStyle="#fff";ctx.font="700 11px Orbitron";ctx.fillText(world.icon+"  "+world.name,24,30);ctx.restore()}
function finishGame(){game.over=true;game.running=false;const score=Math.floor(game.score);game.best=Math.max(game.best,score);localStorage.dinoBest=game.best;document.getElementById("finalScore").textContent=score;document.getElementById("finalCoins").textContent=game.coins;document.getElementById("finalBest").textContent=game.best;document.getElementById("endTitle").textContent="RUN ENDED";document.getElementById("endMessage").textContent="You survived "+Math.floor(game.elapsed)+" seconds in "+game.world.name+".";showScreen("endScreen");refreshStats()}
function jump(){if(game.running&&!game.paused)player.jump(false,game.world.id==="moon"?1050:1500)}
function slide(){if(game.running&&!game.paused)player.slide()}
function togglePause(){if(!game.running)return;game.paused=!game.paused;const overlay=document.getElementById("gameOverlay");overlay.classList.toggle("hidden",!game.paused);document.getElementById("overlayTitle").textContent=game.paused?"EXPEDITION PAUSED":"READY TO RUN?";document.getElementById("overlayText").textContent=game.paused?"Take a breath. The world can wait.":"Jump over hazards. Collect energy. Survive the unknown.";document.getElementById("overlayBtn").textContent=game.paused?"RESUME RUN":"BEGIN RUN";if(!game.paused){game.last=performance.now();requestAnimationFrame(loop)}}
