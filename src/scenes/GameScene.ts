import Phaser from 'phaser';
import { Progression } from '../systems/Progression';

type Enemy = Phaser.GameObjects.Arc & { hp:number; speed:number; boss:boolean };
export class GameScene extends Phaser.Scene {
 private player!:Phaser.Physics.Arcade.ArcadePhysicsCallback; 
 private avatar!:Phaser.GameObjects.Arc;
 private cursors!:Phaser.Types.Input.Keyboard.CursorKeys;
 private keys!:Record<string,Phaser.Input.Keyboard.Key>;
 private enemies:Enemy[]=[]; private bullets:Phaser.GameObjects.Arc[]=[];
 private lastShot=0; private spawnTimer=0; private elapsed=0; private hp=100; private speed=245; private damage=1;
 private invulnerable=0; private dashCooldown=0; private dashMs=0; private joy={x:0,y:0};
 private progress=new Progression(); private hud!:Phaser.GameObjects.Text; private healthBar!:Phaser.GameObjects.Rectangle; private xpBar!:Phaser.GameObjects.Rectangle;
 private paused=false; private wave=1; private dashButton!:Phaser.GameObjects.Container;
 constructor(){super('Game');}
 create(){
  const w=this.scale.width,h=this.scale.height;
  this.cameras.main.setBackgroundColor('#090d1c');
  const grid=this.add.graphics();grid.lineStyle(1,0x173044,.42);for(let x=0;x<w;x+=48)grid.lineBetween(x,0,x,h);for(let y=0;y<h;y+=48)grid.lineBetween(0,y,w,y);
  this.avatar=this.add.circle(w/2,h/2,13,0x68f7ff).setStrokeStyle(3,0xffffff).setDepth(4);
  this.physics.add.existing(this.avatar);const body=this.avatar.body as Phaser.Physics.Arcade.Body;body.setCircle(12);body.setCollideWorldBounds(true);
  this.cursors=this.input.keyboard!.createCursorKeys();this.keys=this.input.keyboard!.addKeys('W,A,S,D,SPACE') as Record<string,Phaser.Input.Keyboard.Key>;
  this.hud=this.add.text(18,16,'',{fontFamily:'Orbitron',fontSize:'13px',color:'#c7faff',lineSpacing:8}).setScrollFactor(0).setDepth(20);
  this.healthBar=this.add.rectangle(18,85,180,7,0x00e5ff).setOrigin(0,0).setScrollFactor(0).setDepth(20);
  this.xpBar=this.add.rectangle(18,98,180,4,0xa77bff).setOrigin(0,0).setScrollFactor(0).setDepth(20);
  this.add.text(w-18,18,'NEON RIFT',{fontFamily:'Orbitron',fontSize:'12px',color:'#426b7b'}).setOrigin(1,0).setScrollFactor(0).setDepth(20);
  this.add.text(w/2,18,'WAVE 01',{fontFamily:'Orbitron',fontSize:'12px',color:'#5af5e6'}).setOrigin(.5,0).setScrollFactor(0).setDepth(20).setName('waveLabel');
  this.createTouchControls();this.physics.world.setBounds(0,0,w,h);
  this.scale.on('resize',(size:Phaser.Structs.Size)=>{this.physics.world.setBounds(0,0,size.width,size.height);});
 }
 private createTouchControls(){
  const h=this.scale.height,w=this.scale.width;
  this.add.circle(92,h-90,48,0x15233c,.58).setStrokeStyle(2,0x55f5df,.55).setScrollFactor(0).setDepth(30);
  const knob=this.add.circle(92,h-90,21,0x55f5df,.7).setScrollFactor(0).setDepth(31);
  this.input.on('pointerdown',(p:Phaser.Input.Pointer)=>{
   if(p.x<Math.min(190,w*.38)&&p.y>h*.55){this.joy={x:0,y:0};this.setStick(p.x,p.y,knob,h);}
  });
  this.input.on('pointermove',(p:Phaser.Input.Pointer)=>{if(p.isDown&&p.x<Math.min(210,w*.42)&&p.y>h*.48)this.setStick(p.x,p.y,knob,h);});
  this.input.on('pointerup',()=>{this.joy={x:0,y:0};knob.setPosition(92,h-90);});
  this.dashButton=this.add.container(w-82,h-88).setScrollFactor(0).setDepth(32);
  const ring=this.add.circle(0,0,38,0xff4f9a,.2).setStrokeStyle(2,0xff4f9a,.9);
  const label=this.add.text(0,0,'DASH',{fontFamily:'Orbitron',fontSize:'11px',color:'#fff'}).setOrigin(.5);
  this.dashButton.add([ring,label]);ring.setInteractive(new Phaser.Geom.Circle(0,0,42),Phaser.Geom.Circle.Contains);ring.on('pointerdown',()=>this.dash());
 }
 private setStick(x:number,y:number,knob:Phaser.GameObjects.Arc,h:number){
  const dx=x-92,dy=y-(h-90),len=Math.max(1,Math.hypot(dx,dy)),m=Math.min(1,len/44);
  this.joy={x:dx/len*m,y:dy/len*m};knob.setPosition(92+this.joy.x*27,h-90+this.joy.y*27);
 }
 private moveVector(){const k=this.keys,c=this.cursors;let x=Number(c.right.isDown||k.D.isDown)-Number(c.left.isDown||k.A.isDown)+this.joy.x;let y=Number(c.down.isDown||k.S.isDown)-Number(c.up.isDown||k.W.isDown)+this.joy.y;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}return{x,y};}
 private dash(){
  if(this.dashCooldown>0||this.paused)return;const v=this.moveVector();if(!v.x&&!v.y)return;
  const body=this.avatar.body as Phaser.Physics.Arcade.Body;body.setVelocity(v.x*700,v.y*700);this.dashMs=170;this.dashCooldown=1200;this.invulnerable=300;
  this.cameras.main.shake(90,.002);
 }
 update(time:number,delta:number){
  if(this.paused)return;const dt=Math.min(delta/1000,.05);this.elapsed+=dt;this.spawnTimer+=dt;this.progress.elapsed=this.elapsed;
  this.invulnerable=Math.max(0,this.invulnerable-delta);this.dashCooldown=Math.max(0,this.dashCooldown-delta);
  const body=this.avatar.body as Phaser.Physics.Arcade.Body;
  if(this.dashMs>0)this.dashMs-=delta;else{const v=this.moveVector();body.setVelocity(v.x*this.speed,v.y*this.speed);}
  if(Phaser.Input.Keyboard.JustDown(this.keys.SPACE))this.dash();
  const nextWave=1+Math.floor(this.elapsed/22);if(nextWave!==this.wave){this.wave=nextWave;const label=this.children.getByName('waveLabel') as Phaser.GameObjects.Text;if(label)label.setText('WAVE '+String(this.wave).padStart(2,'0'));this.cameras.main.flash(180,30,190,180);}
  if(this.spawnTimer>Math.max(.32,1.15-this.wave*.055)){this.spawnEnemy();this.spawnTimer=0;}
  if(time-this.lastShot>Math.max(170,390-(this.progress.level-1)*15)){this.shoot();this.lastShot=time;}
  for(const e of [...this.enemies]){
   const a=Phaser.Math.Angle.Between(e.x,e.y,this.avatar.x,this.avatar.y);e.x+=Math.cos(a)*e.speed*dt;e.y+=Math.sin(a)*e.speed*dt;
   if(Phaser.Math.Distance.Between(e.x,e.y,this.avatar.x,this.avatar.y)<25&&this.invulnerable<=0){this.hp-=e.boss?30*dt:20*dt;this.invulnerable=120;if(this.hp<=0){this.endGame();return;}}
  }
  for(const b of [...this.bullets]){
   const target=this.enemies.find(e=>e.active&&Phaser.Math.Distance.Between(e.x,e.y,b.x,b.y)<e.radius+5);
   if(target){target.hp-=this.damage;b.destroy();this.bullets=this.bullets.filter(x=>x!==b);if(target.hp<=0){this.progress.kills++;this.progress.coins+=target.boss?25:2;this.progress.score+=target.boss?250:20;this.burst(target.x,target.y,target.boss?0x9b75ff:0xff4f9a);target.destroy();this.enemies=this.enemies.filter(x=>x!==target);if(this.progress.addXp(target.boss?35:10))this.levelUp();}continue;}
   if(!b.active||b.x<0||b.y<0||b.x>this.scale.width||b.y>this.scale.height){b.destroy();this.bullets=this.bullets.filter(x=>x!==b);}
  }
  this.hud.setText('LVL '+this.progress.level+'     KILLS '+this.progress.kills+'     CREDITS '+this.progress.coins+'\nSCORE '+this.progress.score+'     HP '+Math.ceil(this.hp)+'     XP '+this.progress.xp+'/'+this.progress.next);
  this.healthBar.width=180*Math.max(0,this.hp/100);this.healthBar.fillColor=this.hp<30?0xff416d:0x00e5ff;this.xpBar.width=180*this.progress.xp/this.progress.next;
 }
 private spawnEnemy(){
  const w=this.scale.width,h=this.scale.height,s=Phaser.Math.Between(0,3);const x=s===0?0:s===1?w:Phaser.Math.Between(0,w),y=s===2?0:s===3?h:Phaser.Math.Between(0,h);
  const boss=this.wave%5===0&&this.enemies.filter(e=>e.boss).length===0&&Math.random()<.14;
  const e=this.add.circle(x,y,boss?23:Phaser.Math.Between(9,14),boss?0x9b75ff:0xff3d81).setStrokeStyle(2,boss?0xd4c0ff:0xffa4ca) as Enemy;
  e.hp=boss?12+this.wave*2:1+Math.floor(this.wave/4);e.speed=(boss?42:55)+Math.min(95,this.elapsed*1.3);e.boss=boss;this.enemies.push(e);
  if(boss)this.add.text(x,y-34,'ELITE',{fontFamily:'Orbitron',fontSize:'10px',color:'#c4a7ff'}).setDepth(5);
 }
 private shoot(){
  if(!this.enemies.length)return;const target=this.enemies.reduce((a,b)=>Phaser.Math.Distance.Between(a.x,a.y,this.avatar.x,this.avatar.y)<Phaser.Math.Distance.Between(b.x,b.y,this.avatar.x,this.avatar.y)?a:b);
  const angle=Phaser.Math.Angle.Between(this.avatar.x,this.avatar.y,target.x,target.y);const b=this.add.circle(this.avatar.x,this.avatar.y,4,0xfff17a).setDepth(3);this.bullets.push(b);
  this.tweens.add({targets:b,x:this.avatar.x+Math.cos(angle)*600,y:this.avatar.y+Math.sin(angle)*600,duration:600,ease:'Linear',onComplete:()=>{b.destroy();this.bullets=this.bullets.filter(x=>x!==b);}});
 }
 private burst(x:number,y:number,color:number){for(let i=0;i<7;i++){const p=this.add.circle(x,y,3,color);this.tweens.add({targets:p,x:x+Phaser.Math.Between(-28,28),y:y+Phaser.Math.Between(-28,28),alpha:0,scale:.2,duration:280,onComplete:()=>p.destroy()});}}
 private levelUp(){
  this.paused=true;(this.avatar.body as Phaser.Physics.Arcade.Body).setVelocity(0,0);
  const shade=this.add.rectangle(this.scale.width/2,this.scale.height/2,this.scale.width,this.scale.height,0x050817,.88).setScrollFactor(0).setDepth(80);
  const title=this.add.text(this.scale.width/2,this.scale.height*.28,'LEVEL UP',{fontFamily:'Orbitron',fontSize:'30px',color:'#55f5df'}).setOrigin(.5).setScrollFactor(0).setDepth(81);
  const choices=[{n:'OVERCHARGE',d:'Урон +1',fn:()=>this.damage++},{n:'ION DRIVE',d:'Скорость +12%',fn:()=>this.speed+=28},{n:'NANOREPAIR',d:'Здоровье +35',fn:()=>this.hp=Math.min(100,this.hp+35)},{n:'RAPID FIRE',d:'Стрельба быстрее',fn:()=>this.lastShot-=100}].sort(()=>Math.random()-.5).slice(0,3);
  const objects:Phaser.GameObjects.GameObject[]=[shade,title];
  choices.forEach((c,i)=>{const x=this.scale.width*(i+1)/4,y=this.scale.height*.53;const card=this.add.rectangle(x,y,Math.min(190,this.scale.width/3.6),130,0x14213a).setStrokeStyle(2,0x55f5df).setInteractive({useHandCursor:true}).setScrollFactor(0).setDepth(82);const t=this.add.text(x,y-14,c.n,{fontFamily:'Orbitron',fontSize:'13px',color:'#55f5df',align:'center'}).setOrigin(.5).setScrollFactor(0).setDepth(83);const d=this.add.text(x,y+20,c.d,{fontFamily:'Inter',fontSize:'12px',color:'#fff'}).setOrigin(.5).setScrollFactor(0).setDepth(83);objects.push(card,t,d);card.on('pointerdown',()=>{c.fn();objects.forEach(o=>o.destroy());this.paused=false;});});
 }
 private endGame(){this.progress.finishRun();this.scene.start('GameOver',{score:this.progress.score,kills:this.progress.kills,wave:this.wave,level:this.progress.level});}
}