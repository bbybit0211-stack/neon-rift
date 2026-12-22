const read = (key:string, fallback:number) => { try { return Number(localStorage.getItem('rift_'+key) ?? fallback); } catch { return fallback; } };
const write = (key:string,value:number) => { try { localStorage.setItem('rift_'+key,String(value)); } catch { /* storage disabled */ } };
export class Progression {
  xp=0; level=1; next=30; coins=0; kills=0; score=0; elapsed=0;
  addXp(amount:number) { this.xp+=amount; let leveled=false; while(this.xp>=this.next){this.xp-=this.next;this.level++;this.next=Math.round(this.next*1.35);leveled=true;} return leveled; }
  finishRun() {
    const best=Math.max(read('best',0),this.score);
    const totalCoins=read('credits',0)+this.coins;
    write('best',best);write('credits',totalCoins);write('runs',read('runs',0)+1);
    return {best,credits:totalCoins,runs:read('runs',0)};
  }
  static stats(){return {best:read('best',0),credits:read('credits',0),runs:read('runs',0)};}
}