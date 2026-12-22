import Phaser from 'phaser';
import { Progression } from '../systems/Progression';
export class MenuScene extends Phaser.Scene {
  constructor(){super('Menu');}
  create(){
    const w=this.scale.width,h=this.scale.height;this.cameras.main.setBackgroundColor('#070914');
    const g=this.add.graphics();g.lineStyle(1,0x173044,.45);for(let x=0;x<w;x+=48)g.lineBetween(x,0,x,h);for(let y=0;y<h;y+=48)g.lineBetween(0,y,w,y);
    for(let i=0;i<85;i++){const s=this.add.circle(Phaser.Math.Between(0,w),Phaser.Math.Between(0,h),Phaser.Math.FloatBetween(.5,1.8),0x6eeaff,.35);this.tweens.add({targets:s,alpha:.08,duration:Phaser.Math.Between(900,2200),yoyo:true,repeat:-1});}
    this.add.text(w/2,h*.2,'NEON RIFT',{fontFamily:'Orbitron',fontSize:Math.min(72,w*.105)+'px',fontStyle:'bold',color:'#eafcff',stroke:'#00d9ff',strokeThickness:2}).setOrigin(.5);
    this.add.text(w/2,h*.29,'SURVIVE THE SIGNAL',{fontFamily:'Orbitron',fontSize:'14px',color:'#7d9bac',letterSpacing:5}).setOrigin(.5);
    this.add.text(w/2,h*.40,'ONE PILOT. ENDLESS WAVES.',{fontFamily:'Inter',fontSize:'15px',color:'#a9bdca'}).setOrigin(.5);
    const stats=Progression.stats();
    this.add.text(w/2,h*.48,'BEST  '+stats.best.toLocaleString()+'     •     CREDITS  '+stats.credits+'     •     RUNS  '+stats.runs,{fontFamily:'Orbitron',fontSize:'12px',color:'#ffe77a'}).setOrigin(.5);
    const button=this.add.rectangle(w/2,h*.62,240,64,0x071f2c).setStrokeStyle(2,0x00e5ff).setInteractive({useHandCursor:true});
    const label=this.add.text(w/2,h*.62,'НАЧАТЬ ИГРУ',{fontFamily:'Orbitron',fontSize:'18px',color:'#8ff7ff'}).setOrigin(.5);
    button.on('pointerover',()=>button.setFillStyle(0x103b4b));button.on('pointerout',()=>button.setFillStyle(0x071f2c));
    button.on('pointerdown',()=>this.scene.start('Game'));label.setInteractive().on('pointerdown',()=>this.scene.start('Game'));
    this.add.text(w/2,h*.78,'WASD / СТРЕЛКИ — ДВИЖЕНИЕ     •     SPACE — РЫВОК\nНА ТЕЛЕФОНЕ — ВИРТУАЛЬНЫЙ СТИК И КНОПКА DASH\nАВТОМАТИЧЕСКАЯ СТРЕЛЬБА ПО БЛИЖАЙШЕМУ ВРАГУ',{fontFamily:'Inter',fontSize:'12px',color:'#617887',align:'center',lineSpacing:8}).setOrigin(.5);
    this.add.text(w/2,h*.94,'RIFT DIVISION  /  PROTOCOL 001',{fontFamily:'Orbitron',fontSize:'9px',color:'#344d60',letterSpacing:3}).setOrigin(.5);
  }
}