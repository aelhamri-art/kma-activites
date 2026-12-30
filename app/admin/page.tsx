'use client'
import {useState} from 'react'
export default function Admin(){
 const [rows,set]=useState<Record<string,string>[]>([]),[msg,M]=useState('')
 return <section className="admin-page"><small>KMA Activités · Accès réservé</small><h2>Demandes reçues</h2><form onSubmit={async e=>{e.preventDefault();set([]);const key=new FormData(e.currentTarget).get('key');const res=await fetch('/api/demandes',{headers:{authorization:'Bearer '+key},cache:'no-store'});if(!res.ok)return M(res.status===401?'Accès refusé':'Base indisponible');let data=await res.json();set(data);M(data.length+' demandes')}}><label>Clé administrateur<input name="key" type="password" required/></label><button className="btn dark">Consulter</button></form><p>{msg}</p>{rows.map(r=><details key={r.id}><summary>{new Date(r.created).toLocaleString('fr-FR')} · {r.kind} · {r.city} · {r.service}</summary><p>{r.contact} · {r.email}</p><pre style={{whiteSpace:'pre-wrap'}}>{r.details}</pre></details>)}</section>
}
