import {useState} from 'react'
import {chime} from './sprites'

export default function Salt(){
 const [shake,trigger]=useState(0)
 return <button className="hot salt" data-tip="Shake Salt" aria-label="Shake the salt shaker" onClick={()=>{trigger(s=>s+1);chime()}}>
 <svg key={shake} className={shake?'rattle':''} viewBox="0 0 22 30" shapeRendering="crispEdges" aria-hidden>
 <path fill="#1d1919" d="M5 0h12v2h2v7h-1v3h2v4h1v12h-2v2H3v-2H1V16h1v-4h2V9H3V2h2z"/>
 <path fill="#adaba0" d="M5 3h12v5H5z"/><path fill="#e9debd" d="M6 2h10v2H6z"/>
 <path fill="#232125" d="M7 3h1v1H7zm3 0h2v1h-2zm4 0h1v1h-1z"/>
 <path fill="#9eaca8" d="M6 10h10v3h2v4h1v10H3V17h1v-4h2z"/>
 <path fill="#fcf0d2" d="M5 17h4v-2h5v2h3v9H5z"/><path fill="white" d="M6 12h2v12H6z"/>
 <path fill="#994933" d="M4 18h14v6H4z"/><path fill="#ffebc8" d="M13 19H9v2h3v1H9v1h4v-3h-3v-.5h3z"/>
 </svg>
 {shake>0&&<div aria-hidden key={'coins'+shake} className="coins">{['₹','$','₹','€','₹'].map((v,i)=><i key={i} style={{animationDelay:i*.12+'s',left:15+i*12+'%'}}>{v}</i>)}</div>}
 </button>
}
