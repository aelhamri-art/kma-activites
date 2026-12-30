import postgres from 'postgres'
let connection:ReturnType<typeof postgres>
async function db(){
 if(!process.env.DATABASE_URL)return null
 const sql=connection??=postgres(process.env.DATABASE_URL,{max:3,connect_timeout:6})
 await sql`create table if not exists leads(id uuid primary key,kind text,service text,city text,details text,contact text,email text,created timestamptz default now())`
 return sql
}
const fail=(status:number)=>new Response(null,{status})
export async function POST(req:Request){
 if(!req.headers.get('content-type')?.includes('application/json'))return fail(400)
 const v=await req.json().catch(()=>null)
 if(!v||!['À l’année','Saison 2027','Renfort express','Candidature'].includes(v.mode)||!Array.isArray(v.services)||!v.services.length||v.services.length>3||v.services.some((s:string)=>!['Propreté','Veille de nuit','Sérénité'].includes(s))||['city','dates','name','phone'].some(k=>typeof v[k]!=='string'||!v[k].trim())||!/^\+?[\d ().-]{8,22}$/.test(v.phone)||JSON.stringify(v).length>4000||(v.mode!=='Renfort express'&&!/^\S+@\S+\.\S+$/.test(v.email||'')))return fail(400)
 const sql=await db()
 if(!sql)return fail(503)
 const id=crypto.randomUUID()
 const details=['phone','dates','site','volume0','volume1','volume2','keep','experience'].map((k,i)=>v[k]?['Téléphone','Période','Établissement','Propreté','Nuit','Sérénité','Interne','Expérience'][i]+' : '+v[k]:'').filter(Boolean).join('\n')
 await sql`insert into leads(id,kind,service,city,details,contact,email) values(${id},${v.mode},${v.services.join(', ')},${v.city},${details},${v.name},${v.email||''})`
 return Response.json({id},{status:201})
}
export async function GET(req:Request){
 if(!process.env.ADMIN_TOKEN||req.headers.get('authorization')!=='Bearer '+process.env.ADMIN_TOKEN)return fail(401)
 const sql=await db()
 if(!sql)return fail(503)
 return Response.json(await sql`select * from leads order by created desc limit 200`,{headers:{'Cache-Control':'no-store'}})
}
