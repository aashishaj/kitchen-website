import {getDb} from '../../../db'
import {reservations} from '../../../db/schema'
export async function POST(req:Request){
 const bad=()=>new Response('Check the details',{status:400})
 if(!req.headers.get('content-type')?.includes('application/json'))return bad()
 const body=await req.json().catch(()=>null) as Record<string,unknown>|null
 const values=['name','email','company','dish','tier'].map(k=>typeof body?.[k]==='string'?body[k].trim():'')
 const [name,email,company,dish,tier]=values
 if(values.some(v=>!v||v.length>500)||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email)||!['Waitlist','Early access','Design partner'].includes(tier))return bad()
 await getDb().insert(reservations).values({id:crypto.randomUUID(),name,email,company,dish,tier,created:new Date().toISOString()})
 return Response.json({ok:true})
}
