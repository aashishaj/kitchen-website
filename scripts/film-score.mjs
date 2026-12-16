// Original 24-second cue. Warm electric keys, plucked bass, brushed offbeats and interface sounds.
export default function score(){
  const rate=44100, out=new Float32Array(rate*24),tau=2*Math.PI
  let seed=2005
  function noise(){seed=Math.imul(seed,1664525)+1013904223|0;return seed/2147483648}
  function add(at,duration,voice){
    const start=Math.round(at*rate)
    for(let i=0;i<duration*rate&&start+i<out.length;i++){
      out[start+i]+=voice(i/rate)*Math.min(1,(duration-i/rate)*30)
    }
  }
  function play(at,note,volume,life,bass=false){
    const freq=tau*440*2**((note-69)/12)
    add(at,life*5,t=>{
      const p=freq*t,env=Math.min(1,t*110)*Math.exp(-t/life)
      return volume*env*(Math.sin(p+.45*Math.sin(2*p)*Math.exp(-t*8))+
        (bass?.27:.13)*Math.sin(p*2.004)+.08*Math.sin(p*3.01)*Math.exp(-t*6))
    })
  }
  const bars=[
    [41,57,60,64,67],[38,53,57,60,64],[43,58,62,65,69],[36,58,62,64,69],
    [41,57,60,64,67],[45,55,60,64,67],[43,58,62,65,69],[36,58,62,64,69],[41,57,60,64,67]
  ]
  bars.forEach(([root,...keys],i)=>{
    const start=i*2.5
    play(start,root,.12,.53,true)
    keys.forEach((n,j)=>play(start+.018*j,n,.047,i===8?1.03:.47))
    if(i===8)return
    play(start+1.25,root+7,.078,.31,true)
    keys.slice(0,3).forEach((n,j)=>play(start+1.65+.014*j,n,.029,.23))
    for(let k=0;k<4;k++){
      add(start+k*.625+.397,.125,t=>noise()*.018*Math.exp(-t*36)*Math.min(1,t*540))
      add(start+k*.625,.14,t=>.055*Math.sin(tau*(68*t+1.35*(1-Math.exp(-t*41))))*Math.exp(-24*t))
    }
  })
  for(const [at,n] of [[.33,72],[.8,76],[1.25,79],[1.93,81],[2.46,76],[3.12,72],[4.16,69],[5.57,70],[6.25,74],[7,77],[8.12,76],[12.5,72],[12.92,76],[13.75,79],[15,77],[16.25,74],[16.87,70],[17.53,69],[20,69],[20.41,72],[20.79,76],[21.25,79],[21.87,77]])play(at,n,.055,.35)
  for(const time of [4.22,4.87,7.7,15.53,18.42]){
    add(time,.082,t=>(noise()*.085+.11*Math.sin(3100*t))*Math.exp(-t*85))
    play(time+.025,63,.055,.046)
  }
  for(const [i,time] of [9,10.34,11.68].entries())play(time,[72,76,79][i],.068,.2)
  play(18.49,81,.075,.32);play(18.65,84,.056,.48)
  const pcm=Buffer.alloc(out.length*2)
  out.forEach((v,i)=>{
    const echo=i>13230?out[i-13230]*.095:0
    const fade=Math.min(1,(out.length-i)/rate)
    pcm.writeInt16LE(Math.round(26500*fade*Math.tanh((v+echo)*1.48)),i*2)
  })
  return pcm
}
