import {useRef,useLayoutEffect} from 'react'
import {Droplet} from 'lucide-react'

export type Trip='sleep'|'water'|'fetch'|'putBack'

// All poses share one pixel grid and a single ground line at y=44.
function paint(c:CanvasRenderingContext2D,pose:'walk'|'sleep'|'drink'|'pick',left:boolean,t:number,turn:number,lift=0,pivot:number|null=null){
 const black='#100f14',fur='#27262c',rim='#55515a',light='#a59a8a'
 const asleep=pose==='sleep',down=pose==='drink'||pose==='pick'

 function box(x:number,y:number,w:number,h:number,color:string){
  c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)
 }
 // Fill integer scanlines so the sprite stays sharp even on a high-DPI screen.
 function poly(color:string,...p:number[]){
  for(let y=0;y<50;y++){
   const cuts:number[]=[]
   for(let i=0;i<p.length;i+=2){
    const j=(i+2)%p.length
    if((p[i+1]>y)!==(p[j+1]>y))cuts.push(Math.round(p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1])))
   }
   cuts.sort((a,b)=>a-b)
   for(let k=0;k<cuts.length;k+=2)box(cuts[k],y,cuts[k+1]-cuts[k],1,color)
  }
 }
 c.clearRect(0,0,80,50);c.save()
 if(left){c.translate(80,0);c.scale(-1,1)}
 box(15,43,48,2,'#0003');box(20,45,38,1,'#0002')
 // Keep both ears inside the sprite at the top of the stride.
 const stride=Math.sin(t/109)
 const bounce=asleep?Math.round(Math.sin(t/640)):down?0:Math.round(Math.abs(stride)*1.5)
 const h=asleep?30:pose==='pick'?28-Math.round(lift*15):down?26+Math.round(Math.sin(t/135)):14+Math.round(3*turn)
 if(pivot!==null){
  // Face the viewer briefly so the bone follows the muzzle around the turn.
  const shift=6*pivot
  c.translate(shift,0)
  for(const x of [29,44]){
   box(x,27,7,17,black);box(x+1,29,5,13,fur);box(x,41,8,3,black);box(x+1,42,5,1,rim)
  }
  poly(black,26,22,31,14,48,14,54,22,52,34,47,38,33,38,27,33)
  poly(fur,28,22,34,16,47,16,52,23,50,34,34,35,29,31)
  box(29,23,22,4,"#c04932");box(38,27,4,3,"#edb958")
  c.translate(shift,0)
  poly(black,27,4,36,10,44,10,53,4,52,21,46,27,34,27,28,21)
  poly(fur,29,7,36,12,44,12,51,7,50,20,45,25,35,25,30,20)
  for(const x of [33,45]){box(x,16,3,3,black);box(x,16,2,2,"#c98945");box(x,16,1,1,"white")}
  box(36,20,8,5,black);box(38,20,4,1,light)
 }else{
  if(!asleep){
   for(const back of [true,false])for(const near of [false,true]){
    const x=back?23:49,phase=t/109+(near?0:Math.PI)+(back?Math.PI:0)
    const dx=down?0:Math.round(6*Math.sin(phase)),y=44-(down?0:Math.round(3*Math.max(0,Math.cos(phase))))
    const foot=x+dx+(near?2:-3)+Math.round((near?1:-1)*turn*2)
    const knee=x+Math.round(dx*.45)+(back?-3:1)+(near?1:-2)
    poly(black,x-5,23,x+5,23,knee+3,33,foot+2,y-4,foot+5,y-3,foot+5,y,foot-3,y,foot-3,y-4,knee-3,33)
    if(near){
     poly(fur,x-4,24,x+4,24,knee+2,33,foot+1,y-3,foot+4,y-2,foot+4,y-1,foot-2,y-1,knee-2,33)
     box(foot+1,y-2,3,1,rim)
    }
   }
   const wag=Math.round(2*Math.sin(t/190)-turn)+1
   poly(black,23,24,12,20,5,13+wag,5,6+wag,10,2+wag,18,4+wag,18,10+wag,12,9+wag,12,11+wag,17,14,23,15)
   poly(fur,22,22,13,19,6,12+wag,6,6+wag,11,3+wag,17,5+wag,17,9+wag,12,7+wag,10,10+wag,16,15,23,16)
   box(8,5+wag,6,1,light)
  }
  c.translate(0,bounce)
  const y=asleep?27:16
  poly(black,13,y+13,16,y+3,23,y,48,y+1,57,y+4,54,y+16,43,y+16,32,y+13,22,y+17)
  poly(fur,16,y+11,17,y+4,23,y+1,47,y+2,53,y+6,50,y+13,43,y+14,32,y+11,23,y+14)
  poly(rim,16,y+7,19,y+2,24,y,43,y+1,46,y+3,24,y+2,19,y+5)
  box(23,y,7,1,light)
  if(asleep){
   poly(black,13,38,18,32,26,30,30,37,28,40,48,39,44,44,15,44)
   poly(fur,13,40,22,38,43,39,37,42,14,42)
   poly(black,14,38,18,32,26,31,31,37,36,41,43,41,43,44,16,44)
   poly(fur,15,39,19,34,25,33,30,38,34,41,18,42)
   box(18,35,6,1,rim)
   box(42,41,27,3,black);box(46,41,18,1,rim)
   box(62,42,6,1,light)
  }
  poly(fur,39,y+5,49,h-3,60,h+2,55,h+12,50,y+14,44,y+12)
  poly('#b94129',43,h+2,47,h-2,56,h+9,52,h+13)
  poly('#ef7748',45,h+2,47,h,54,h+9,52,h+10)
  box(50,h+9,3,3,'#e9b55f')
  // Tapered muzzle, dark coat, tall triangular ears and a curved tail.
  poly(black,58,h,65,h-10,66,h-1,63,h+3)
  poly(black,49,h+3,48,h-10,57,h-5,64,h-4,68,h+3,76,h+6,74,h+11,61,h+13,53,h+10)
  poly(fur,51,h+1,50,h-8,56,h-4,63,h-3,67,h+4,73,h+6,69,h+10,60,h+11,54,h+8)
  poly('#664943',51,h-6,56,h-2,52,h+1)
  box(56,h-4,7,1,rim);box(49,h-9,1,7,light)
  box(61,h+2,4,2,black)
  if(asleep){box(61,h+3,4,1,rim)}else{box(62,h+2,2,2,'#c98945');box(63,h+2,1,1,'white')}
  box(72,h+5,4,3,black);box(73,h+5,2,1,light)
  box(66,h+9,6,1,rim);box(67,h+10,5,1,black);box(51,h+10,2,2,"#edb958")
  if(pose==='drink')box(71,h+11,2,3+Math.round(Math.sin(t/135)),'#dc897d')
 }
 c.restore()
 // The centre of the jaws in sprite pixels, relative to the feet.
 const dx=pivot===null?29:12*pivot
 return [(left?-1:1)*dx,pivot===null?h+12+bounce-44.5:-17]
}

function drawBone(c:CanvasRenderingContext2D){
  const colors:Record<string,string>={'#':'#291e19',o:'#bf9364',c:'#f5dbac',w:'#fff1ce'}
  const rows=[
   ' ###          ### ',
   '#wwc#        #wwc#',
   '#wccc########cccc#',
   ' #cwwwwwwwwwwcco# ',
   '  #cccccccccccc#  ',
   ' #wcccccccccccco# ',
   '#wcccoooooooocccc#',
   '#cco##########cco#',
   ' ###          ### ',
  ]
 rows.forEach((row,y)=>[...row].forEach((pixel,x)=>{
  if(pixel!==' '){c.fillStyle=colors[pixel];c.fillRect(x,y,1,1)}
 }))
}

type Point=[number,number]
const ease=(v:number)=>{const f=Math.min(1,Math.max(0,v));return f*f*(3-2*f)}
function route(home:Point,end:Point,w:number,p:number):Point{
 const aisle=w*(w<760?.502:.38),bend=w*(w<760?.011:.026)
 const points=[home,[aisle-bend,home[1]-w*.018],[aisle+bend,end[1]+w*.085],end]
 const stops=[0,.29,.78,1]
 const n=p<=.29?0:p<=.78?1:2
 const f=(p-stops[n])/(stops[n+1]-stops[n])
 return points[n].map((v,i)=>{
  const next=points[n+1][i]
  const enter=n?(next-points[n-1][i])*.38:0
  const leave=n<2?(points[n+2][i]-v)*.38:0
  return v+(next-v)*ease(f)+f*(1-f)*((1-f)*enter-f*leave)
 }) as Point
}

export default function Kiwi({trip,move,day,atRug,setAtRug}:{trip:Trip;move:(v:Trip)=>void;day:boolean;atRug:boolean;setAtRug:(v:boolean)=>void}){
 const dog=useRef<HTMLButtonElement>(null),toy=useRef<HTMLButtonElement>(null)
 const theme=useRef(day)
 theme.current=day
 const busy=trip!=='sleep'
 useLayoutEffect(()=>{
  const el=dog.current!,bone=toy.current!,floor=el.parentElement!
  const ctx=el.querySelector('canvas')!.getContext('2d')!
  const sprite=bone.querySelector('canvas')!
  drawBone(sprite.getContext('2d')!)
  const mat=floor.querySelector<HTMLElement>('.mat')!,rug=floor.querySelector<HTMLElement>('.chair')!
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  const water=trip==='water',fetching=trip==='fetch',putting=trip==='putBack'
  const start=performance.now(),depart=putting?840:0,arrive=depart+2950
  const drinkMs=2200
  const turnAt=arrive+(water?drinkMs+240:520),back=turnAt+340,homeAt=back+2950
  const finish=homeAt+(fetching?500:0)
  let raf=0,last=-Infinity
  function draw(now:number){
   if(now-last<(busy?24:100)){raf=requestAnimationFrame(draw);return}
   last=now
   const t=still?finish:now-start
   const u=el.offsetWidth/80,w=floor.clientWidth,day=theme.current
   const home:Point=[rug.offsetLeft+rug.offsetWidth*.56,rug.offsetTop+rug.offsetHeight*.91]
   const bed:Point=[home[0]-29*u,home[1]-4.5*u]
   const spot:Point=[mat.offsetLeft+mat.offsetWidth*(day?102:100)/213,mat.offsetTop+mat.offsetHeight*(day?171:153)/194]
   const end:Point=water?[mat.offsetLeft+mat.offsetWidth*78/213-32*u,mat.offsetTop+mat.offsetHeight*(day?126:106)/194+7*u]:[spot[0]-29*u,spot[1]+4.5*u]
   const p=!busy?0:t<back?Math.max(0,Math.min(1,(t-depart)/2950)):Math.max(0,(homeAt-t)/2950)
   const [x,y]=route(home,end,w,p)
   let left=!busy||t>=back,pose:Parameters<typeof paint>[1]=busy?'walk':'sleep'
   let lift=1,pivot:number|null=null
   if(putting&&t<depart){
    left=true;pose='pick';lift=ease((t-100)/340)
    if(t>=500)pivot=1-Math.floor((t-500)*3/340)
   }else if(busy&&t>=turnAt&&t<back){
    pivot=1-Math.floor((t-turnAt)*3/340)
   }else if(busy&&t>=arrive-300&&t<turnAt){
    pose=water&&t>=arrive&&t<turnAt-240?'drink':'pick'
    lift=1-ease((t-arrive+300)/300)+ease((t-turnAt+360)/320)
   }else if(fetching&&t>=homeAt-270){
    pose='pick';lift=1-ease((t-homeAt+270)/380)
   }
   const turn=p>.29&&p<.78?Math.sin(Math.PI*(p-.29)/.49)*(left?1:-1):0
   const jaw=paint(ctx,pose,left,still?0:now,turn,lift,pivot)
   const held=fetching?t>=arrive&&t<homeAt+120:putting&&t>=90&&t<arrive
   const onRug=fetching?t>=homeAt+120:putting?t<90:atRug
   const [bx,by]=held?[x+jaw[0]*u,y+jaw[1]*u]:onRug?bed:spot
   el.style.visibility=bone.style.visibility='visible'
   el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-89%)'
   bone.style.transform='translate('+bx+'px,'+by+'px) translate(-50%,-50%)'
   sprite.style.width=18*u+'px'
   if(busy&&t>=finish){
    if(!water)setAtRug(fetching)
    move('sleep')
   }else if(!still)raf=requestAnimationFrame(draw)
  }
  draw(start)
  const resize=()=>{cancelAnimationFrame(raf);last=-Infinity;draw(performance.now())}
  window.addEventListener('resize',resize)
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)}
 },[trip,atRug,move,setAtRug,busy, busy?null:day])
 const label=atRug?'Put the bone back':'Fetch the bone'
 return <>
  <button ref={dog} disabled={busy} className={'kiwi '+(busy?'moving':'sleep')} onClick={()=>move('water')} aria-label="Send Kiwi for water">
   <canvas width="80" height="50"/><span>Kiwi <Droplet/></span></button>
  <button ref={toy} className="chew" disabled={busy} onClick={()=>move(atRug?'putBack':'fetch')} aria-label={label} data-tip={label}>
   <canvas width="18" height="9"/></button>
 </>
}
