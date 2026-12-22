import Phaser from 'phaser';
import { Progression } from '../systems/Progression';
export class GameOverScene extends Phaser.Scene {
 constructor(){super('GameOver');}
 create(data:{score:number;kills:number;wave:number;level:number}){
  const w=this.scale.width,h=this.scale.height;this.cameras.main.setBackgroundColor('#080d1b');
  const g=this.add.graphics();g.lineStyle(1,0x172542,.5);for(let x=0;x<w;x+=42)g.lineBetween(x,0,x,h);for(let y=0;y<h;y+=42)g.lineBetween(0,y,w,y);
  const stats=Progression.stats();
  this.add.text(w/2,h*.2,'SIGNAL LOST',{fontFamily:'Orbitron',fontSize:Math.min(48,w*.08)+'px',color:'#ff4f9a',fontStyle:'bold'}).setOrigin(.5);
  this.add.text(w/2,h*.31,'RUN SUMMARY',{fontFamily:'Orbitron',fontSize:'13px',color:'#8b9ab8',letterSpacing:4}).setOrigin(.5);
  this.add.text(w/2,h*.49,'SCORE       '+data.score.toLocaleString()+'\nELIMINATIONS  '+data.kills+'\nWAVE         '+data.wave+'\nPILOT LEVEL  '+data.level+'\nPERSONAL BEST '+stats.best.toLocaleString(),{fontFamily:'Orbitron',fontSize:'15px',color:'#f4f7ff',align:'left',lineSpacing:12}).setOrigin(.5);
  const btn=this.add.rectangle(w/2,h*.73,230,58,0x55f5df).setInteractive({useHandCursor:true});
  this.add.text(w/2,h*.73,'ПОВТОРИТЬ ЗАБЕГ',{fontFamily:'Orbitron',fontSize:'14px',color:'#07121b',fontStyle:'bold'}).setOrigin(.5);
  btn.on('pointerdown',()=>this.scene.start('Game'));
  const back=this.add.text(w/2,h*.84,'В ГЛАВНОЕ МЕНЮ',{fontFamily:'Orbitron',fontSize:'11px',color:'#8195b4'}).setOrigin(.5).setInteractive();
  back.on('pointerdown',()=>this.scene.start('Menu'));
 }
}