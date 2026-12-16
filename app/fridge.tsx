import {useEffect,useId,useRef,useState} from 'react'

const packs=['Twenty','Outline','Metabase']

// Artwork lives on a 70-unit grid, inside the existing enamel frame.
function Shelves({frozen}:{frozen:boolean}){
 return <svg aria-hidden="true" className="shelves" viewBox="0 0 70 70" preserveAspectRatio="none" shapeRendering="crispEdges">
  <path fill="#3c2d23" d="M0 0H70V70H0z"/>
  <path fill={frozen?'#809da2':'#bd8550'} d="M2 2H68V68H2z"/>
  <path fill={frozen?'#c5dad8':'#ffe7af'} d="M6 6H64V63H6z"/>
  <path fill={frozen?'#e7f5ea':'#fff2cf'} d="M2 2H68L63 7H7zM3 67L7 62H63L67 67z"/>
  <path fill={frozen?'#a2bec1':'#edc280'} d="M6 8H9V61H6zM61 8H64V61H61z"/>
  <path fill="#765339" d="M26 3H44V7H26z"/><path fill="#fffde1" d="M27 3H43V6H27z"/>
  {[34,61].map(y=><g key={y} transform={`translate(3 ${y})`}>
   <path fill="#79583c" d="M0 0H64V3H0z"/><path fill="#fff9dc" d="M0 0H64V1H0z"/>
  </g>)}
  {frozen?<g stroke="#43372a" strokeWidth="1.3" strokeLinejoin="round">
   {/* Frozen peas, ice cream and ice cubes */}
   <path fill="#7d9857" d="M9 14H26L25 19L27 33H8L10 19Z"/>
   <path fill="#dce5a5" d="M9 15H26V18H9z"/>
   <path fill="#a3ca65" d="M11 24H23V29H11z"/>
   <path fill="#ebae93" d="M30 19H47L45 33H32Z"/>
   <path fill="#fff0cf" d="M29 17H48V21H29z"/>
   <path fill="#cd6751" d="M36 25H41V29H36z"/>
   <path fill="#96cbd6" d="M49 26H63V33H49zM51 19H58V26H51z"/>
   <path stroke="#f4fcff" d="M53 24V21H56M51 31V28H54M58 31V28H61"/>
   <path fill="#e6f7f1" stroke="none" d="M5 6H22V9H16V12H13V9H8V14H5zM52 6H65V13H62V9H56V11H52z"/>
  </g>:<>
   <g className="food"><title>GitHub milk</title>
    <path fill="#392b22" d="M10 9H23V13L26 17V34H7V17L10 13Z"/>
    <path fill="#fff5d8" d="M11 11H22V14L24 18V32H9V18L11 14Z"/>
    <path fill="#6795aa" d="M11 11H22V13H11zM9 17H24V19H9zM9 30H24V32H9z"/>
    <path fill="#302d30" d="M11 20H13V21H17V20H19V22H20V25H19V26H17V29H14V28H12V27H11V26H13V27H14V26H12V25H11Z"/>
    <path fill="#c4d4cd" d="M21 19H24V30H21z"/>
   </g>
   <g className="food"><title>GitLab orange juice</title>
    <path fill="#493123" d="M33 10H42V16L46 20V34H29V20L33 16Z"/>
    <path fill="#f6a346" d="M35 14H40V17L44 21V32H31V21L35 17Z"/>
    <path fill="#b8492c" d="M33 11H42V14H33z"/>
    <path fill="#fff0c9" d="M31 21H44V31H31z"/>
    <path fill="#ed7032" d="M32 26L34 22L36 25H39L41 22L43 26L38 30Z"/>
    <path fill="#b43d25" d="M35 25H40L38 30Z"/>
   </g>
   <g className="food"><title>Repository sauce</title>
    <path fill="#493123" d="M53 13H60V21L63 24V34H50V24L53 21Z"/>
    <path fill="#be4c35" d="M55 17H58V22L61 25V32H52V25L55 22Z"/>
    <path fill="#84985b" d="M53 14H60V17H53z"/>
    <path stroke="#ffefc7" strokeWidth="1.4" fill="none" d="M56 28L58 26H60V28L58 30M57 29L55 31H53V29L55 27"/>
   </g>
   <g className="food"><title>ZIP butter</title>
    <path fill="#503721" d="M7 48H32V61H7z"/>
    <path fill="#efb54d" d="M9 50H30V60H9z"/><path fill="#fff1b5" d="M9 50H30V53H9z"/>
    <path fill="#5b3928" d="M12 53H17V54H16V55H15V56H14V57H17V58H12V57H13V56H14V55H15V54H12zM19 53H20V58H19zM22 53H26V56H23V58H22z"/>
    <path fill="#ffdf94" d="M23 54H25V55H23z"/>
   </g>
   <g className="food"><title>App basket</title>
    <path fill="#364524" d="M35 52V44H40V41H45V46H49V43H55V46H60V43H64V54Z"/>
    <path fill="#91ab58" d="M37 45H41V43H44V48H47V52H41V49H37zM54 49H59V47H62V51H54z"/>
    <path fill="#b74429" d="M44 50H47V47H52V49H55V55H44z"/><path fill="#ffae66" d="M46 50H49V52H46z"/>
    <path fill="#513621" d="M34 51H65V55H63V61H36V55H34Z"/>
    <path fill="#c48849" d="M35 52H64V54H35zM38 55H61V59H38z"/>
    <path stroke="#835831" d="M42 55V59M47 55V59M52 55V59M57 55V59"/>
   </g>
   <path fill="#fff9df" opacity=".75" d="M10 20h1v5h-1zM33 18h2v2h-2zM53 24h2v3h-2zM10 54h1v5h-1zM39 46h2v2h-2z"/>
  </>}
 </svg>
}

// Each face uses the same two-source-pixel grid as the shelf illustrations.
// The pull projects out from the enamel, so its profile survives the swing.
function EnamelDoor({frozen}:{frozen:boolean}){
 const h=frozen?58:72
 const top=frozen?13:8
 return <div className="door-slab" aria-hidden="true">
  <svg className="door-edge" viewBox={`0 0 10 ${h}`} preserveAspectRatio="none">
   <path fill="#271b14" d={`M0 1H7V0H9V2H10V${h-2}H9V${h}H1V${h-2}H0Z`}/>
   <path fill="#897362" d={`M1 3H2V${h-3}H1Z`}/>
   <path fill="#b48e67" d={`M3 2H9V${h-2}H3Z`}/>
   <path fill="#e5c595" d={`M4 3H7V2H9V${h-5}H7V${h-3}H4Z`}/>
   <path fill="#fff0ca" d={`M7 2H9V${h-8}H8V8H7ZM4 4H7V5H4Z`}/>
   <path fill="#876949" d={`M4 ${h-5}H6V${h-4}H9V${h-2}H4Z`}/>
  </svg>
  <svg className="door-face" viewBox={`0 0 70 ${h}`} preserveAspectRatio="none">
   <path fill="#241913" d={frozen?'M0 0H70V57H68V58H2V57H0Z':'M0 0H70V67H69V69H67V71H65V72H5V71H3V69H1V67H0Z'}/>
   <path fill="#b98e63" d={frozen?'M1 0H69V55H67V56H2V55H1Z':'M1 1H69V66H68V68H66V70H4V68H2V66H1Z'}/>
   <path fill="#edd0a8" d={frozen?'M1 0H68V53H66V55H2V54H1Z':'M1 1H68V65H67V67H65V69H5V68H3V66H1Z'}/>
   <path fill="#ffe6be" d={frozen?'M3 0H65V2H67V50H65V53H62V54H4V52H3Z':'M3 2H65V3H67V61H66V65H64V67H6V66H4V63H3Z'}/>
   <path fill="#fff0cd" d={frozen?'M4 1H53V2H29V3H7V5H5V33H4Z':'M4 2H62V3H29V4H7V6H5V41H4Z'}/>
   <path fill="#fffbea" d={frozen?'M3 4H4V2H6V1H61V2H65V4H66V6H65V5H63V3H7V4H5V6H4V49H3Z':'M3 3H5V2H61V3H6V4H4V59H3ZM4 60H5V63H7V65H5V64H4Z'}/>
   <path fill="#f5d8ac" d={`M64 6H66V${h-10}H65V${h-8}H64Z`}/>
   <path fill="#fff5d4" d="M6 5H14V6H8V7H6Z"/>
   {frozen?<FreezerMagnets/>:<g transform="translate(53 12)">
    {/* Small gilt four-point star, like an appliance maker's badge. */}
    <path fill="#ad7844" d="M4 0H6V3H7V4H10V6H7V7H6V10H4V7H3V6H0V4H3V3H4Z"/>
    <path fill="#ffce65" d="M4 2H5V4H8V5H5V8H4V5H2V4H4Z"/>
    <path fill="#fff9db" d="M4 3H5V5H4Z"/>
   </g>}
   <g transform={`translate(6 ${top})`}>
    <path fill="#9c714f" opacity=".45" d="M1 2H8V34H7V36H2V35H1Z"/>
    <path fill="#3b2c22" d="M0 1H7V6H0ZM0 28H7V33H0Z"/>
    <path fill="#ad947b" d="M1 2H6V5H1ZM1 29H6V32H1Z"/>
   </g>
  </svg>
  <div className="door-pull" style={{top:100*top/h+'%',height:100*34/h+'%'}}>
   <svg className="pull-side" viewBox="0 0 7 34" preserveAspectRatio="none">
    <path fill="#241b18" d="M0 1H5V0H7V34H5V33H0V28H4V6H0Z"/>
    <path fill="#978674" d="M0 2H5V5H0ZM0 29H5V32H0Z"/>
    <path fill="#ddd2bb" d="M0 2H5V3H0ZM5 3H6V29H5Z"/>
   </svg>
   <svg className="pull-front" viewBox="0 0 7 34" preserveAspectRatio="none">
    <path fill="#251b18" d="M1 0H6V1H7V33H6V34H1V33H0V1H1Z"/>
    <path fill="#736357" d="M1 2H6V32H1Z"/>
    <path fill="#beb4a7" d="M1 2H5V27H4V29H1Z"/>
    <path fill="#e6e0d3" d="M1 2H5V5H3V8H2V25H1Z"/>
    <path fill="#fffcef" d="M2 1H5V2H3V4H2Z"/>
    <path fill="#a79c8c" d="M2 31H5V32H2Z"/>
   </svg>
  </div>
 </div>
}

function FreezerMagnets(){
 const photo=useId()
 return <>
  {/* Original tilted print, in the source room's coordinates. */}
  <svg x="34" y="23.5" width="29" height="29" viewBox="737 462 60 60" overflow="hidden">
   <defs><clipPath id={photo}><path d="M746 463L796 472L787 522L737 513Z"/></clipPath></defs>
   <g clipPath={`url(#${photo})`}>
    <image href="/room1.png" width="827" height="1902"/>
   </g>
  </svg>
  <g transform="translate(22 13)">
   <path fill="#af8052" opacity=".5" d="M3 7H17V14H15V17H5V16H3Z"/>
   <path fill="#38241b" d="M1 6H3V4H6V3H9V4H14V5H16V7H17V12H15V14H13V15H5V14H3V13H1V11H0V7H1Z"/>
   <path fill="#bf3c1b" d="M2 6H4V5H13V6H15V8H16V11H14V13H12V14H5V13H3V11H1V8H2Z"/>
   <path fill="#f36532" d="M3 7H5V6H12V7H14V11H12V12H5V11H3Z"/>
   <path fill="#ffdd9b" d="M3 7H5V8H4V10H3Z"/>
   <path fill="#3a421d" d="M3 2H7V3H8V0H10V3H14V4H12V5H11V7H9V6H8V7H6V5H5V4H3Z"/>
   <path fill="#93a03b" d="M5 3H7V4H9V1H10V4H12V5H9V6H8V5H6V4H5Z"/>
  </g>
 </>
}

export default function Fridge({demo,callKiwi}:{demo:(index:number)=>void;callKiwi:()=>void}){
 const [freezer,freeze]=useState(false),[fridge,chill]=useState(false)
 const unit=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  if(!freezer&&!fridge)return
  function dismiss(e:Event){
   if(e.target instanceof Node&&!unit.current?.contains(e.target)){freeze(false);chill(false)}
  }
  function escape(e:KeyboardEvent){
   if(e.key==='Escape'){
    const active=document.activeElement
    if(unit.current?.contains(active))active?.closest('.compartment')?.querySelector('button')?.focus()
    freeze(false);chill(false)
   }
  }
  document.addEventListener('pointerdown',dismiss)
  document.addEventListener('focusin',dismiss)
  document.addEventListener('keydown',escape)
  return ()=>{document.removeEventListener('pointerdown',dismiss);document.removeEventListener('focusin',dismiss);document.removeEventListener('keydown',escape)}
 },[freezer,fridge])
 return <div ref={unit} className={'icebox'+(freezer||fridge?' lit':'')}>
  {['freezer','fridge'].map((name,i)=>{
   const frozen=i===0,open=frozen?freezer:fridge
   return <div key={name} className={`compartment ${name}${open?' ajar':''}`}>
    <button className="door-toggle" aria-expanded={open} aria-label={`${open?'Close':'Open'} ${name}`} onClick={()=>frozen?freeze(!freezer):chill(!fridge)}>
     <Shelves frozen={frozen}/>
    </button>
    {frozen&&<div className="frozen-apps" inert={!open}>
     {packs.map((app,j)=><button key={app} aria-label={`Try ${app} demo`} data-tip={app} onClick={()=>{unit.current?.querySelector<HTMLButtonElement>('.freezer .door-toggle')?.focus();freeze(false);chill(false);demo(j)}}>
      <svg aria-hidden="true" viewBox="0 0 18 18" shapeRendering="crispEdges">
       <path fill="#43382e" d="M1 2H17V18H1z"/><path fill={['#ce7657','#668c9e','#668667'][j]} d="M2 4H16V17H2z"/>
       <path fill="#fff2cb" d="M2 3H16V5H2z"/>
       <path fill="#fff6de" d={['M5 7H13V9H10V15H8V9H5z','M5 7H13V9H5zM5 10H11V12H5zM5 13H12V15H5z','M5 12H7V15H5zM8 9H10V15H8zM11 7H13V15H11z'][j]}/>
      </svg>
     </button>)}
    </div>}
    {/* Keep the entire door above the contents during both directions of travel. */}
    <EnamelDoor frozen={frozen}/>
   </div>
  })}
  {!freezer&&<button className="hot photo" data-tip="Call Kiwi" onClick={callKiwi} aria-label="Call Kiwi"/>}
 </div>
}
