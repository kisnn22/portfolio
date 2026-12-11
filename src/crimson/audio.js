let ctx,master,voices=[],enabled=false;
export async function enableAudio(){
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;
 if(!ctx){ctx=new Audio();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);}
 await ctx.resume();enabled=true;master.gain.setTargetAtTime(.13,ctx.currentTime,.2);
 if(!voices.length)for(const f of [55,82.41,110,164.81]){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=.065;o.connect(g).connect(master);o.start();voices.push(o);}
 return true;
}
export function muteAudio(){enabled=false;if(ctx)master.gain.setTargetAtTime(0,ctx.currentTime,.08);}
export function sound(kind='click'){if(!enabled||ctx?.state!=='running')return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(kind==='hover'?680:220,t);o.frequency.exponentialRampToValueAtTime(110,t+.16);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(master);o.start(t);o.stop(t+.2);}
export function pauseAudio(){ctx?.suspend();}
export function disposeAudio(){enabled=false;voices.forEach(o=>o.stop());voices=[];ctx?.close();ctx=null;master=null;}