'use client'
import {useState,useEffect,useRef,FormEvent} from 'react'
import {Sprite,chime} from './sprites'
import Kiwi,{type Trip} from './kiwi'
import {KitchenWindow,Piece} from './furniture'
import Fridge from './fridge'
import Salt from './salt'
import {Sun,Moon,AlignLeft,LayoutGrid,ChevronDown,ArrowUpRight,X,ArrowRight,Play} from 'lucide-react'

const apps=[
 {name:'Twenty',type:'Sales',link:'twentyhq/twenty',title:'Quote a café order',note:'Maple Café wants 12 bags of House Blend. Send them a price and keep track of the order.'},
 {name:'Outline',type:'Handbook',link:'outline/outline',title:'Look up a brew recipe',note:'It’s your first shift behind the bar. How much coffee goes into a pour-over?'},
 {name:'Metabase',type:'Orders',link:'metabase/metabase',title:'Plan the next roast',note:'Check which blends regulars came back for before you order more beans.'}
]
const recipes=[
 ['Pour-over','15 g coffee','250 ml water','Wet the filter first. Pour 45 ml over the grounds, wait 30 seconds, then add the rest in slow circles.'],
 ['Espresso','18 g coffee','36 g yield','Level the grounds and tamp evenly. Aim for a 28-second shot. If it runs too fast, grind a little finer.'],
 ['Cold brew','100 g coffee','1 litre water','Use a coarse grind. Stir in cold water, cover and refrigerate overnight. Strain before serving.']
]
const orders=[[42,28,16],[36,45,21],[54,39,25]]
type Panel='demo'|'book'|'film'|'signup'
function Demo({join,initial}:{join:(dish:string)=>void;initial:number}){
 const [index,choose]=useState(initial),[stage,set]=useState(0),[item,select]=useState(0)
 const a=apps[index],running=stage===4
 const action=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  if(stage>0&&stage<4){
   const timer=setTimeout(()=>set(stage+1),600)
   return ()=>clearTimeout(timer)
  }
  if(stage===4)action.current?.focus({preventScroll:true})
 },[stage])
 const options=index===1?recipes.map(r=>r[0]):['March','April','May']
 return <>
  <div className="demo-brand"><Sprite name="mug"/> Finch Coffee <small>Sample shop</small></div>
  <div className="demo-tabs">{apps.map((v,i)=><button key={v.name} aria-pressed={i===index} onClick={()=>{if(i!==index){choose(i);set(0);select(0)}}}>{v.name}</button>)}</div>
  <div className="screen">
   {!running?<><h2>{a.title}</h2><p>{a.note}</p>
    <div className="repo"><span>GitHub project</span><code>github.com/{a.link}</code></div>
    <button className="primary" disabled={stage!==0} onClick={()=>set(1)} aria-live="polite">{stage===0?<>Run {a.name} <Play size={16}/></>:['','Creating the database…','Connecting services…','Opening '+a.name+'…'][stage]}</button>
   </>:index===0?<><div className="deal-head"><h2>Maple Café</h2><span role="status">{['Enquiry','Quote sent','Won'][item]}</span></div>
    <div className="invoice"><div>House Blend <span>12 × $18</span></div><div>Wholesale total <b>$216</b></div></div>
    <p aria-live="polite">{['“Could you get us a dozen bags by Friday?”','“That works for us. We’ll take all 12.”','Order confirmed. Pack 12 bags for Friday.'][item]}</p>
    <button className="primary deal-action" ref={action} onClick={()=>select((item+1)%3)}>{['Send quote','Mark as won','Start over'][item]} <ArrowRight size={17}/></button>
   </>:<>
    <h2>{index===1?'Brew guide':'Repeat orders'}</h2>
    <div className="filters">{options.map((name,i)=><button ref={i===0?action:undefined} key={name} aria-pressed={i===item} onClick={()=>select(i)}>{name}</button>)}</div>
    {index===1?<div aria-live="polite" className="recipe"><b>{recipes[item][1]} · {recipes[item][2]}</b><p>{recipes[item][3]}</p></div>:
    <div aria-live="polite" className="roasts">{['House Blend','Decaf','Dark Roast'].map((name,i)=><div key={name}>{name}<span><i style={{width:orders[item][i]/60*100+'%'}}/></span><b>{orders[item][i]}</b></div>)}<p>{orders[item].reduce((sum,n)=>sum+n)} repeat orders in {options[item]}.</p></div>}
   </>}
  </div>
  <div className="demo-foot"><span>{running?'Sample data':'Demo only. Nothing gets installed.'}</span>{running&&<button onClick={()=>join(a.name)}>Get early access <ArrowUpRight size={15}/></button>}</div>
 </>
}
function Signup({dish}:{dish:string}){
 const [tier,pick]=useState('Early access'),[state,set]=useState('idle')
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));set('saving')
 try{const res=await fetch('/api/reserve',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,tier})});set(res.ok&&(await res.json() as {ok:boolean}).ok?'done':res.status===400?'invalid':'error')}catch{set('error')}
 }
 if(state==='done')return <div role="status"><Sprite name="pot"/><h2>Order up.<br/>You're on the list.</h2></div>
 return <form onSubmit={submit}><h2>Reserve a table</h2>
 <label>Sign up for<select value={tier} onChange={e=>pick(e.target.value)}>{['Waitlist','Early access','Design partner'].map(v=><option key={v}>{v}</option>)}</select></label>
 <p>{tier==='Waitlist'?'Get an email when Kitchen launches.':tier==='Early access'?'Set up your first app with us on a call.':'Spend a month testing Kitchen with our team.'}</p>
 {['Name','Work email','Company','Which app would you try first?'].map((v,i)=><label key={v}>{v}<input required maxLength={500} type={i===1?'email':'text'} pattern={i===1?undefined:'.*\\S.*'} autoComplete={['name','email','organization','off'][i]} defaultValue={i===3?dish:''} name={['name','email','company','dish'][i]}/></label>)}
 {state==='error'&&<p role="alert">Couldn’t save. Try again or email hello@trykitchen.ai.</p>}{state==='invalid'&&<p role="alert">Check your email and fill in each field.</p>}
 <button className="primary" disabled={state==='saving'}>{state==='saving'?'Saving…':tier==='Waitlist'?'Join waitlist':tier==='Design partner'?'Become a design partner':'Get early access'} <ArrowRight/></button></form>
}
function Reader({open,join,demo,day}:{demo:(index:number)=>void;open:(p:Panel)=>void;join:()=>void;day:boolean}){
 const tasks=['Send a quote and track the deal through to a sale.','Find a pour-over recipe in the team handbook.','Compare repeat orders for three coffee blends.']
 return <div className="reader">
  <div className="readLead">
   <div>
    <h1>Run open-source apps<br/>on your computer.</h1>
    <p>Paste a GitHub link into Kitchen and click Run. Kitchen handles the setup, so you never have to open a terminal.</p>
    <div className="readActions">
     <button className="primary" onClick={()=>demo(0)}>Try the demo <ArrowRight size={18}/></button>
     <button onClick={()=>open('film')}><Play size={16}/> Watch the film</button>
    </div>
   </div>
   <Piece name="book" day={day}/>
  </div>
  <section className="sample-list">
   <h2>What would you like to try?</h2>
   {apps.map((app,i)=><button key={app.name} onClick={()=>demo(i)}>
    <b>{app.name}</b><span>{tasks[i]}</span><em>Try demo <ArrowUpRight size={17}/></em>
   </button>)}
  </section>
  <section className="readNotes" aria-label="Frequently asked questions">
   <details><summary>Do I need to know how to code?</summary>
    <p>No. Paste the project link into Kitchen and click Run. Kitchen installs the app and connects it to its database. The demos above use sample data and don’t install anything.</p>
   </details>
   <details><summary>Which GitHub link do I copy?</summary>
    <p>Open the project’s main page on GitHub and copy the address from your browser. For Twenty, that’s <a href="https://github.com/twentyhq/twenty" target="_blank" rel="noopener noreferrer">github.com/twentyhq/twenty</a>.</p>
   </details>
   <details><summary>Where does my data go?</summary>
    <p>The app’s database stays on your device. If you connect an outside service, like email, it receives the information you send through it.</p>
   </details>
   <details><summary>Can I work offline?</summary>
    <p>You’ll need an internet connection to download the app. After that, you can work with local records offline. Features like sending email still need a connection.</p>
   </details>
   <details><summary>How do I get early access?</summary>
    <p>Tell us which app you’d like to run and we’ll help you set it up on a call. You can also join the waitlist for launch news.</p>
   </details>
  </section>
  <footer><button onClick={join}>Get early access <ArrowUpRight size={17}/></button><a href="mailto:hello@trykitchen.ai">hello@trykitchen.ai</a></footer>
 </div>
}
function Film({tryDemo}:{tryDemo:()=>void}){
 // Choose the composition once per viewing so rotating a phone doesn't restart playback.
 const [portrait]=useState(()=>window.matchMedia('(max-width: 760px) and (orientation: portrait)').matches)
 const video=useRef<HTMLVideoElement>(null)
 const [ended,setEnded]=useState(false)
 return <>
  <div className="film-title"><Sprite name="pot"/>How Kitchen works <span>0:24</span></div>
  <video ref={video} aria-label="Kitchen walkthrough with sample data" aria-describedby="film-summary"
   controls autoPlay playsInline width={portrait?900:1600} height={portrait?1500:900}
   onEnded={()=>setEnded(true)} onPlay={()=>setEnded(false)}
   poster={portrait?'/walkthrough-portrait.jpg':'/walkthrough.jpg'}
   src={portrait?'/kitchen-portrait.mp4':'/kitchen-walkthrough.mp4'}/>
  <div className="film-end">
   {ended?<button onClick={()=>{if(video.current){video.current.currentTime=0;void video.current.play()}}}>Replay</button>:<span>Simulated demo</span>}
   <button onClick={tryDemo}>Try it yourself <ArrowRight size={16}/></button>
  </div>
  <details className="film-text"><summary>Read the transcript</summary>
   <p id="film-summary">Paste the GitHub link for Twenty, a sales app, into Kitchen and click Run. Kitchen installs Twenty, creates a database and connects the two on your device.</p>
   <p>In the sample sales pipeline, Maple Café wants 12 bags of House Blend. Send a quote for $216. The café accepts, so you mark the deal as won.</p>
  </details>
 </>
}
export default function Home(){
 const [atRug,setAtRug]=useState(false)
 const [day,light]=useState(false),[panel,open]=useState<Panel|null>(null),[dish,pre]=useState(''),[water,run]=useState(false),[trip,move]=useState<Trip>('sleep')
 const [initial,start]=useState(0),[swaps,swapped]=useState(0)
 const [simple,read]=useState(false)
 const [preview,setPreview]=useState(false)
 const [lifting,lift]=useState(false)
 function demo(index:number){start(index);open('demo')}
 function stoveDemo(stove:HTMLButtonElement){
  // Anchor the first frame to the pot even when the page is scrolled.
  const rect=stove.getBoundingClientRect()
  const style=dialog.current!.style
  style.setProperty('--pot-x',rect.left+rect.width/2-innerWidth/2+'px')
  style.setProperty('--pot-y',rect.top+rect.height/2-innerHeight/2+'px')
  lift(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  demo(0)
 }
 function switchMode(){
 const next=!simple
 read(next);setPreview(false);move('sleep')
 localStorage.setItem('kitchen-layout',next?'simple':'room')
 history.replaceState(null,'',location.pathname+location.search+(next?'#simple':''))
 window.scrollTo({top:0,behavior:'instant'})
 }
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{light(localStorage.getItem('kitchen-mode')==='day');read(location.hash==='#simple'||(!location.hash&&localStorage.getItem('kitchen-layout')==='simple'))},[])
 function toggle(){localStorage.setItem('kitchen-mode',day?'night':'day');light(!day);swapped(n=>n+1)}
 useEffect(()=>{if(water){const t=setTimeout(()=>run(false),2400);return()=>clearTimeout(t)}},[water])
 useEffect(()=>{if(panel){dialog.current?.showModal();dialog.current!.scrollTop=0;dialog.current!.querySelector('button')?.focus()}},[panel])
 function join(v=''){pre(v);chime(true);open('signup')}
 return <main className={day?'day':''} data-theme-switch={swaps>0?true:undefined}>
 <div className={simple?"room simple":"room"}>
 <header><strong><Sprite name="pot"/>Kitchen</strong><button className="mode" aria-label={simple?"Kitchen view":"Simple view"} onClick={switchMode}>{simple?<><LayoutGrid/>Kitchen view</>:<><AlignLeft/>Simple view</>}</button><button className="reserve" aria-label="Get early access" onClick={()=>join()}><span>Get early access</span> <ArrowUpRight/></button><button className="switch" aria-label={day?'Switch to night':'Switch to day'} onClick={toggle}>{day?<Moon/>:<Sun/>}</button></header>
 {simple?<Reader day={day} demo={demo} open={open} join={()=>join()}/>:<><div className="intro"><h1>Paste a link.<br/>Get a working app.</h1>
 <p>Run a CRM, wiki, or dashboard on your own computer. Paste a GitHub link and Kitchen handles the setup.</p>
 <a href="#explore"><ChevronDown/>Explore the kitchen</a></div>
 <div className="scene">
 <KitchenWindow day={day} swaps={swaps} onToggle={toggle}/>
 <div className={lifting&&panel==='demo'?"counter lifting":"counter"}>
 <Piece name="counter" day={day}/>
 <button className="hot stove" onClick={e=>stoveDemo(e.currentTarget)}><span>Try the demo <ArrowUpRight/></span></button>
 <button className="hot tap" data-tip="Run tap" aria-label="Run the tap" onClick={()=>run(!water)}/>
 {/* Use the counter's source coordinates so the sink rim hides the falling water. */}
 {water&&<svg className="water" aria-hidden="true" viewBox="34 385 780 306" shapeRendering="crispEdges">
  <svg x="349" y={day?475:472} width="26" height={day?60:63} viewBox="0 0 26 60" preserveAspectRatio="none" overflow="hidden">
   <g className="fall">
    <path fill="#5895aa" opacity=".78" d="M10 0h6v10h-1v50h-4V10h-1z"/>
    <path fill="#afe3ed" opacity=".82" d="M11 0h4v9h-1v51h-2V9h-1z"/>
    <path className="current" fill="#efffff" d="M12 -18h1v8h-1zM13 -6h1v3h-1zM12 0h1v8h-1zM13 12h1v3h-1zM12 18h1v8h-1zM13 30h1v3h-1zM12 36h1v8h-1zM13 48h1v3h-1zM12 54h1v8h-1z"/>
   </g>
   <g className="impact">
    <path className="ripple" fill="#94d5e2" d="M6 57h14v1H6zM3 58h3v2H3zM20 58h3v2h-3z"/>
    <path fill="#c4eef2" d="M9 59h8v1H9zM11 58h4v1h-4z"/>
    <path className="spray" fill="#b4e5ec" d="M12 58h2v2h-2z"/>
    <path className="spray right" fill="#d1f5ff" d="M12 58h2v2h-2z"/>
   </g>
  </svg>
 </svg>}
 <Fridge demo={demo} callKiwi={()=>{if(trip==='sleep')move('water');document.querySelector('.floor')?.scrollIntoView({block:'center'})}}/>
 <Salt/>
 </div>
 <div className="floor" id="explore">
 <button className="hot cookbook" onClick={()=>open('book')}><Piece name="book" day={day}/><span>How it works <ArrowUpRight/></span></button>
 <div className="mat"><Piece name="bowl" day={day}/>
 <button className="hot bowl" disabled={trip!=='sleep'} data-tip="Water for Kiwi" onClick={()=>move('water')} aria-label="Send Kiwi for water"><i>✦</i></button>
 </div>
 <button className="hot tv" onPointerEnter={e=>{if(e.pointerType==="mouse"&&!matchMedia("(prefers-reduced-motion: reduce)").matches) setPreview(true)}} onPointerLeave={()=>setPreview(false)} onClick={()=>open('film')}><Piece name="tv" day={day}/>{preview&&!panel&&<video aria-hidden="true" src="/kitchen-tv.mp4" muted autoPlay playsInline loop/>}<span>Watch the film <ArrowUpRight/></span><i/></button>
 <div className="chair"><Piece name="chair" day={day}/></div>
 <Kiwi atRug={atRug} setAtRug={setAtRug} trip={trip} day={day} move={move}/>
 <button className="hot table" onClick={()=>join()}><Piece name="table" day={day}/><span>Reserve a table <ArrowUpRight/></span><i className="steam"/></button>
 <button className="hot bell" onClick={()=>join()}><Piece name="bell" day={day}/><span>Get updates <ArrowUpRight/></span><i/></button>
 <a className="email" href="mailto:hello@trykitchen.ai">hello@trykitchen.ai</a>
 </div>
 </div></>}</div>
 <dialog ref={dialog} data-from-stove={lifting&&panel==='demo'?true:undefined} aria-label={panel?({demo:"Try Kitchen",film:"Kitchen film",signup:"Reserve a table",book:"How it works"})[panel]:"Kitchen"} onClose={()=>{lift(false);open(null)}} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} className={panel||''}>
 <article><button aria-label="Close" className="close" onClick={()=>dialog.current?.close()}><X/></button>
 {panel==='film'&&<Film tryDemo={()=>demo(0)}/>}
 {panel==='demo'&&<Demo initial={initial} join={join}/>}
 {panel==='book'&&<><small>HOW IT WORKS</small><h2>Set up a sales tracker</h2>
 <h3>01 &nbsp; Paste a project link</h3><p>Copy the GitHub link for Twenty, an open-source CRM. Paste it into Kitchen.</p>
 <h3>02 &nbsp; Click Run</h3><p>Kitchen installs Twenty, creates its database and connects the two.</p>
 <h3>03 &nbsp; Start working</h3><p>Add a customer, record a call and choose a follow-up date. The records stay on your computer.</p>
 <button className="primary" onClick={()=>demo(0)}>Try the demo <ArrowRight/></button><button className="link" onClick={()=>{dialog.current?.close();switchMode()}}>Read the full overview</button></>}
 {panel==='signup'&&<Signup dish={dish}/>}</article></dialog></main>
}
