import {useId,useEffect,useRef,useState} from 'react'
import {daylightOutlines} from './daylight-outlines'
import {nightOutlines} from './night-outlines'

// Each piece uses its own viewport into the same two illustrated rooms.
// Paths are in the original artwork's coordinate system.
const pieces={
 window:'445 95 362 317',
 counter:'34 385 780 306',
 book:'47 745 408 307',
 tv:'430 1031 384 335',
 chair:'20 1137 377 359',
 table:'43 1520 404 258',
 bell:'520 1652 307 250',
 bowl:'580 714 213 194',
}

// The trailing vine sits above the counter so it can hang over the fridge. Same viewBox as the window, so it lines up exactly.
const birds={parrot:{href:"/parrot.png",x:610,y:297,width:44,height:45},owl:{href:"/owl.png",x:614,y:296,width:36,height:44}}

export function KitchenWindow({day,swaps,onToggle}:{day:boolean;swaps:number;onToggle:()=>void}){
 const bird=birds[day?"parrot":"owl"]
 const [x,y,width,height]=pieces.window.split(" ").map(Number)
 const action=day?"Switch to night":"Switch to day"
 return <>
  <div className="window">
   <Piece name="window" day={day}/>
   <span className="window-stars" aria-hidden="true"><i/><i/></span>
   <button type="button" className="window-bird" onClick={onToggle} aria-label={`${action} using the ${day?"parrot":"owl"}`} data-tip={action} style={{
    left:`${100*(bird.x+bird.width/2-x)/width}%`,
    top:`${100*(bird.y+bird.height/2-y)/height}%`,
    width:`${100*bird.width/width}%`,
    height:`${100*bird.height/height}%`,
   }}/>
  </div>
  <Vine day={day} swaps={swaps}/>
 </>
}

function ParrotWings(){
 const {x,y}=birds.parrot
 return <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
  <g className="parrot-wing wing-up">
   <path fill="#292919" d="M24 28H19V25H16V21H13V16H11V10H13V5H16V2H19V6H22V10H25V15H28V23H26V26H24Z"/>
   <path fill="#809529" d="M24 25H20V22H17V18H15V13H13V10H15V6H17V5H18V8H21V12H23V16H26V22H24Z"/>
   <path fill="#b4bc42" d="M16 7H18V10H20V14H22V19H20V16H18V13H16Z"/>
  </g>
  <g className="parrot-wing wing-down">
   <path fill="#292919" d="M23 20H27V23H29V28H27V33H23V37H18V40H10V37H12V33H15V29H17V25H20V22H23Z"/>
   <path fill="#7d9429" d="M23 23H26V28H24V32H21V36H17V38H13V35H16V31H18V27H21V25H23Z"/>
   <path fill="#b4bc42" d="M23 25H25V29H22V32H19V34H16V32H18V29H20V27H23Z"/>
  </g>
 </g>
}

const owlWingOutline="M12 20H5V18H0V15H-6V12H-13V10H-20V16H-18V23H-14V28H-9V31H-2V34H7V31H12Z"
const owlWingFeathers="M10 22H4V20H-1V17H-7V14H-13V12H-17V17H-15V23H-11V26H-6V29H1V31H7V29H10Z"
const owlWingHighlight="M-16 15H-13V17H-8V20H-4V23H1V26H6V28H0V26H-5V23H-10V20H-14V17H-16Z"

function OwlWings(){
 const {x,y,width}=birds.owl
 return <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
  <g className="owl-wings">
   {["","translate("+width+" 0) scale(-1 1)"].map(transform=>
    <g key={transform} transform={transform}>
     <path fill="#2c201a" d={owlWingOutline}/>
     <path fill="#88603b" d={owlWingFeathers}/>
     <path fill="#bd8f57" d={owlWingHighlight}/>
    </g>
   )}
  </g>
 </g>
}
// Day has a parrot on the sill, night has an owl. When the mode changes, the old bird flies off and the new one lands.
function Vine({day,swaps}:{day:boolean;swaps:number}){
 const last=useRef(day),[leaving,leave]=useState<"parrot"|"owl"|null>(null),[moved,setMoved]=useState(false)
 // Only animate switches the visitor makes (swaps>0), not the saved mode being restored on load.
 useEffect(()=>{if(last.current!==day){if(swaps>0){leave(last.current?"parrot":"owl");setMoved(true)}last.current=day}},[day,swaps])
 const bird=day?"parrot":"owl"
 return <svg aria-hidden className="art vine" viewBox={pieces.window}>
 <g className={day?"room-art-pair show-day":"room-art-pair"}>
  <image className="room-art-night" href="/vine0.png" x="715" y="353" width="70" height="62"/>
  <image className="room-art-day" href="/vine1.png" x="715" y="353" width="70" height="62"/>
 </g>
 {leaving&&leaving!==bird&&<g key={"out-"+leaving} className={`bird leave ${leaving}`} onAnimationEnd={e=>{if(e.target===e.currentTarget)leave(null)}}>
  {leaving==="owl"&&<OwlWings/>}
  <image {...birds[leaving]}/>
  {leaving==="parrot"&&<ParrotWings/>}
 </g>}
 <g key={bird} className={moved?`bird arrive ${bird}`:"bird"}>
  {moved&&bird==="owl"&&<OwlWings/>}
  <image {...birds[bird]}/>
  {moved&&bird==="parrot"&&<ParrotWings/>}
  {bird==="owl"&&<image className="blink" href="/owl-blink.png" x={614} y={296} width={36} height={44}/>}
 </g>
 </svg>
}
export function Piece({name,day}:{name:keyof typeof pieces,day:boolean}){
 const id='clip'+useId().replace(/[^a-zA-Z0-9]/g,'')
 const view=pieces[name]
 // Separate the stockpot lid from the original counter, including its baked-in steam.
 function artwork(mode:'night'|'day'){
  const source=mode==='day'?'/room1.png':'/room0.png'
  const image=<image href={source} width="827" height="1902"/>
  return <g clipPath={`url(#${id}${mode})`}>
   {name==='counter'?<g clipPath={`url(#${id}base)`}>{image}</g>:image}
  </g>
 }
 return <svg aria-hidden className="art" viewBox={view}>
 <defs>
  <clipPath id={id+'night'}><path d={nightOutlines[name]} clipRule="evenodd"/></clipPath>
  <clipPath id={id+'day'}><path d={daylightOutlines[name]} clipRule="evenodd"/></clipPath>
  {name==='counter'&&<>
   <clipPath id={id+'base'}><path d="M34 385H510V478H591V472H604V385H814V691H34Z"/></clipPath>
   <clipPath id={id+'lid'}><path d="M512 447H565V458H582V465H590V475H587V477H515V475H512Z"/></clipPath>
  </>}
 </defs>
 <g className={day?"room-art-pair show-day":"room-art-pair"}>
  {/* Keep the mat repair inside its own theme before crossfading the two rooms. */}
  <g className="room-art-night">
   {artwork('night')}
   {name==='bowl'&&<svg className="mat-weave" x="659" y="857" width="43" height="21" viewBox="633 857 24 20" preserveAspectRatio="none" overflow="hidden">
    <image href="/room0.png" width="827" height="1902"/>
   </svg>}
  </g>
  <g className="room-art-day">
   {artwork('day')}
   {name==='bowl'&&<svg className="mat-weave" x="661" y="875" width="43" height="21" viewBox="635 875 24 20" preserveAspectRatio="none" overflow="hidden">
    <image href="/room1.png" width="827" height="1902"/>
   </svg>}
  </g>
 </g>
 {name==='counter'&&<>
  <path fill="#361c12" d="M510 475H514V473H523V471H578V473H588V475H591V479H585V481H516V479H510Z"/>
  <path fill="#ba5128" d="M516 475H525V473H577V475H585V478H516Z"/>
  <path fill="#f8ae45" d="M520 476H530V474H575V476H581V478H520Z"/>
  <path fill="#728134" d="M526 475h6v3h-6zM566 474h4v3h-4z"/>
  <path fill="#fff1c2" d="M540 474h5v3h-5zM573 476h5v2h-5z"/>
  <path fill="#ad4323" d="M551 475h6v3h-6z"/>
  <g className="simmer" fill="#ffe7a1">
   <path d="M531 476v-4h4v4zM563 476v-3h3v3z"/>
   <path d="M542 476v-3h3v3zM574 476v-4h4v4z"/>
  </g>
  <g className="pot-lid">
   <path fill="#321a10" d="M513 473H589V477H583V479H519V477H513Z"/>
   <g clipPath={`url(#${id}lid)`}>
    <g className={day?"room-art-pair show-day":"room-art-pair"}>
     <g className="room-art-night" clipPath={`url(#${id}night)`}><image href="/room0.png" width="827" height="1902"/></g>
     <g className="room-art-day" clipPath={`url(#${id}day)`}><image href="/room1.png" width="827" height="1902"/></g>
    </g>
   </g>
  </g>
  <g className="pot-steam" fill="var(--fg)">
   <path d="M528 465h3v-6h-3v-5h-3v6h3z"/>
   <path d="M575 462h3v-5h3v-6h-3v5h-3z"/>
  </g>
 </>}
 </svg>
}
