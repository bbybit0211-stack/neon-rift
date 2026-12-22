import Phaser from 'phaser';
import { GameScene } from './scenes/GameScene';
import { MenuScene } from './scenes/MenuScene';
import { GameOverScene } from './scenes/GameOverScene';
import './style.css';
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO, parent: 'app', backgroundColor: '#070914',
  scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH, width: 960, height: 640 },
  physics: { default: 'arcade', arcade: { debug: false } },
  input: { activePointers: 3 }, scene: [MenuScene, GameScene, GameOverScene]
};
new Phaser.Game(config);