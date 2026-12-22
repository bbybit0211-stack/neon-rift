import Phaser from 'phaser';
export class MenuScene extends Phaser.Scene {
 constructor(){super('Menu');}
 create(){const w=this.scale.width,h=this.scale.height;this.add.rectangle(w/2,h/2,w,h,0x070914);for(let i=0;i<70;i++){this.add.circle(Phaser.Math.Between(0,w),Phaser.Math.Between(0,h),Phaser.Math.FloatBetween(.5,1.8),0x6eeaff,.35);}
 this.add.text(w/2,h*.23,'NEON RIFT',{fontFamily:'Orbitron',fontSize:Math.min(72,w*.105)+'px',fontStyle:'bold',color:'#eafcff',stroke:'#00d9ff',strokeThickness:2}).setOrigin(.5);
 this.add.text(w/2,h*.34,'SURVIVE THE SIGNAL',{fontFamily:'Orbitron',fontSize:'14px',color:'#7d9bac',letterSpacing:5}).setOrigin(.5);
 const button=this.add.rectangle(w/2,h*.58,230,62,0x071f2c).setStrokeStyle(2,0x00e5ff).setInteractive({useHandCursor:true});const label=this.add.text(w/2,h*.58,'НАЧАТЬ ИГРУ',{fontFamily:'Orbitron',fontSize:'18px',color:'#8ff7ff'}).setOrigin(.5);button.on('pointerover',()=>button.setFillStyle(0x103b4b));button.on('pointerout',()=>button.setFillStyle(0x071f2c));button.on('pointerdown',()=>this.scene.start('Game'));label.setInteractive().on('pointerdown',()=>this.scene.start('Game'));
 this.add.text(w/2,h*.78,'WASD / СТРЕЛКИ — ДВИЖЕНИЕ   •   ТЕЛЕФОН — ВИРТУАЛЬНЫЙ СТИК\nАВТОМАТИЧЕСКАЯ СТРЕЛЬБА ПО БЛИЖАЙШЕМУ ВРАГУ',{fontFamily:'Inter',fontSize:'12px',color:'#617887',align:'center',lineSpacing:8}).setOrigin(.5);this.scale.on('resize',()=>this.scene.restart());}
}