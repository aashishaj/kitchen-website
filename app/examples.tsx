import {useState,useEffect} from 'react'
export const examples=[
 {name:'Twenty',title:'Sales',text:'Acorn Studio asked for a quote. Log it in Twenty and set a reminder to call on Friday.'},
 {name:'Outline',title:'Team wiki',text:'Someone asks how to claim a taxi ride. Search the team handbook in Outline for “expenses”.'},
 {name:'Metabase',title:'Orders',text:'Which coffee do people order again? Compare repeat orders by blend in Metabase.'}
]
export function Illustration({index}:{index:number}){
 const [tick,set]=useState(15)
 useEffect(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 set(0)
 const timer=setInterval(()=>set(t=>t+1),230)
 return()=>clearInterval(timer)
 },[])
 const step=tick%24
 const content=[
 ['  +--------------------------+','  |  Acorn Studio            |','  |                          |','  |  ['+(step>=5?'x':' ')+'] Send quote          |','  |  ['+(step>=14?'x':' ')+'] Follow up on Fri    |','  |                          |','  +--------------------------+'],
 ['      ______________________','     /   Team handbook     /|','    /_____________________/ |','    |                     | |','    |  > '+('expenses'.slice(0,Math.min(step,8))+(step<12&&step%2?'_':' ')).padEnd(16)+' | |','    |  '+(step>9?'Expense policy':'').padEnd(18)+' | /','    |_____________________|/'],
 ['    REPEAT ORDERS','    +----------------------',...['House','Decaf','Dark'].map((n,i)=>'    '+n.padEnd(6)+'| '+'#'.repeat(Math.min([12,5,9][i],step+2))), '    +----------------------','    This month']
 ]
 return <pre className="ascii" aria-hidden>{content[index].map((line,i)=><span key={i}>{line}</span>)}</pre>
}
export default function Examples({run}:{run:(i:number)=>void}){
 const [index,pick]=useState(0)
 return <section className="examples"><div><h2>Pick a task</h2>
 <div className="choices">{examples.map((a,i)=><button key={i} aria-pressed={index===i} onClick={()=>pick(i)}>{a.title}</button>)}</div>
 <p>{examples[index].text}</p><button className="link" onClick={()=>run(index)}>Try {examples[index].name} →</button></div>
 <Illustration key={index} index={index}/></section>
}
