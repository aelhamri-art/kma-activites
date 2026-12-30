import postgres from 'postgres'
let connection:ReturnType<typeof postgres>
function db(){
 if(!process.env.DATABASE_URL) return null
 return connection??=postgres(process.env.DATABASE_URL,{max:3})
}
export async function POST(req:Request){
 const v=await req.json().catch(()=>null)
 if(!v||['type','service','city','details','name','email'].some(k=>typeof v[k]!=='string'||!v[k].trim()||v[k].length>1500)||!/^\S+@\S+\.\S+$/.test(v.email))return new Response(null,{status:400})
 const sql=db()
 if(!sql)return new Response(null,{status:503})
 const id=crypto.randomUUID()
 await sql`insert into leads(id,kind,service,city,details,contact,email) values(${id},${v.type},${v.service},${v.city},${v.details},${v.name},${v.email})`
 return Response.json({id},{status:201})
}
export async function GET(req:Request){
 if(!process.env.ADMIN_TOKEN||req.headers.get('authorization')!=='Bearer '+process.env.ADMIN_TOKEN)return new Response(null,{status:401})
 const sql=db()
 if(!sql)return new Response(null,{status:503})
 return Response.json(await sql`select * from leads order by created desc limit 200`,{headers:{'Cache-Control':'no-store'}})
}
