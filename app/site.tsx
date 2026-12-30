'use client'
import {useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
const jobs=[
 ['Propreté','Un étage, un secteur ou tout le site.','Chambres, mobil-homes, sanitaires, parties communes et bureaux. Vous choisissez les zones et la fréquence. Notre responsable répartit les tâches et contrôle le résultat.','Combien de logements ou de m² ?','Une équipe de nettoyage sur les zones confiées, avec contrôle et signalement des espaces prêts.'],
 ['Veille de nuit','Un relais après la fermeture.','Le veilleur prend les consignes, accompagne les arrivées tardives et répond aux demandes pratiques. Le matin, votre équipe retrouve une transmission écrite.','Quels horaires de nuit ?','Une permanence hôtelière de nuit avec consignes de début de service et compte rendu du matin.'],
 ['Sérénité','Un interlocuteur de jour comme de nuit.','Nos agents orientent les vacanciers, rappellent les règles de vie commune et facilitent le dialogue en cas de gêne. Les missions de sécurité privée sont exclues.','Jour, nuit ou les deux ?','Des agents de sérénité sur les créneaux choisis pour informer, dialoguer et transmettre les situations à votre responsable.']
]
const events=[
 ['Une absence','7 h 30','Un membre de l’équipe signale son absence.','Le responsable vérifie les disponibilités et cherche un remplaçant connaissant le site.','Il confirme la relève ou vous propose une adaptation du planning.'],
 ['Un samedi chargé','10 h 00','Des logements supplémentaires doivent être prêts cet après-midi.','Le responsable revoit les priorités avec vous et vérifie les renforts mobilisables.','Après contrôle, la liste des logements prêts est transmise à votre équipe.'],
 ['Une arrivée tardive','23 h 45','Une famille arrive après la fermeture.','Le veilleur applique les consignes laissées par votre établissement et guide la famille.','La relève du matin retrouve la trace de l’arrivée et des demandes à traiter.']]
const demo=[['Planning','Propreté · 9 h – 15 h','Sérénité · 16 h – 22 h','Veille de nuit · 22 h – 7 h'],['Contrôles','Secteur pins · 12 logements prêts','Bungalow 14 · reprise en cours','Sanitaires · contrôle terminé'],['Relève','23 h 45 · Famille attendue installée','6 h 50 · Demande de linge transmise','7 h 00 · Relève terminée']]
const modes=['À l’année','Saison 2027','Renfort express','Candidature']
export default function Site({season=false}:{season?:boolean}){
 const ref=useRef<HTMLDialogElement>(null)
 const [mode,M]=useState(0),[step,S]=useState(0),[selected,P]=useState([0]),[event,E]=useState(0),[tab,T]=useState(0),[error,X]=useState(''),[busy,B]=useState(false),[values,V]=useState<Record<string,string>>({}),[menu,N]=useState(false)
 const job=mode===3,urgent=mode===2
 function start(m:number,i=0){N(false);M(m);S(0);P([i]);V({});X('');ref.current?.showModal()}
 useEffect(()=>{if(ref.current)ref.current.scrollTop=0},[step])
 useEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const mm=gsap.matchMedia()
 mm.add('(prefers-reduced-motion:no-preference)',()=>{
 gsap.from('.hero h1 span',{yPercent:103,stagger:.16,duration:1.05,ease:'power4.out'})
 gsap.from('.cover',{scale:1.13,duration:2.5,ease:'power2.out'})
 gsap.to('.cover',{yPercent:16,scrollTrigger:{trigger:'header',start:'top top',end:'bottom top',scrub:true}})
 gsap.utils.toArray<HTMLElement>('section h2,.card,.panel').forEach(el=>gsap.from(el,{opacity:0,y:48,duration:.85,scrollTrigger:{trigger:el,start:'top 94%'}}))
 })
 return ()=>mm.revert()
 },[])
 const field=(key:string,label:string,type='text',required=true)=><label key={key}>{label}<input type={type} required={required} maxLength={200} value={values[key]||''} onChange={e=>V({...values,[key]:e.target.value})}/></label>
 async function submit(e:React.FormEvent){
 e.preventDefault();X('')
 if(!selected.length)return X('Sélectionnez un métier.')
 if(!step&&!urgent&&!job){S(1);return}
 B(true)
 try{let res=await fetch('/api/demandes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:modes[mode],services:selected.map(i=>jobs[i][0]),...values})})
 if(res.status===400)return X('Vérifiez votre téléphone et vos coordonnées.');if(!res.ok)throw Error()
 S(2)
 }catch{X('Envoi impossible. Votre demande n’a pas été confirmée. Réessayez sans fermer cette fenêtre.')}finally{B(false)}
 }
 return <main>
 <div className="ribbon"><a href={season?'/':'/saison-2027'}>{season?'Voir nos prestations à l’année':'Saison 2027 · Préparez vos besoins dès maintenant'}</a></div>
 <header><div className="cover"/><nav><a className="logo" href="/">KMA<span>Activités</span></a><div className={menu?'links open':'links'}>{[['metiers','Nos métiers'],['continuite','Les imprévus'],['famille','Notre histoire'],['suivi','Suivi client'],['emploi','Recrutement']].map(([id,t])=><a key={id} href={'#'+id} onClick={()=>N(false)}>{t}</a>)}</div><button onClick={()=>start(2)}>Renfort express</button><button className="menu" aria-expanded={menu} onClick={()=>N(!menu)}>{menu?'Fermer':'Menu'}</button></nav>
 <div className="hero"><small>Bassin d’Arcachon & nord des Landes</small>
 <h1><i><span>{season?'Des équipes pour':'Des équipes'}</span></i><i><span>{season?'la saison 2027.':'au quotidien.'}</span></i><i><span>Des solutions pour</span></i><i><span>les imprévus.</span></i></h1>
 <p>Propreté, veille de nuit et agents de sérénité jour et nuit. Renfort et remplacement express inclus dans chaque prestation.</p>
 <button className="cta" onClick={()=>start(1)}>Préparer ma saison 2027</button><button onClick={()=>start(0)}>Étudier mes besoins à l’année</button></div></header>
 <section id="metiers"><small>Nos trois métiers</small><h2>Que souhaitez-vous nous confier ?</h2>
 <div className="cards">{jobs.map(([name,headline,body],i)=><div key={name} className="card"><div className="pic" style={{backgroundPosition:[100,50,0][i]+'% center'}}/><h3>{name}</h3><b>{headline}</b><p>{body}</p><div><button onClick={()=>start(season?1:0,i)}>Planifier</button><button onClick={()=>start(2,i)}>Renfort express</button></div></div>)}</div>
 <p>Pour chaque métier, nous organisons les plannings, les remplacements et le suivi. L’intervention dépend des disponibilités confirmées. Les heures hors contrat font l’objet d’un accord préalable.</p></section>
 <section id="continuite"><small>Continuité de service · exemples</small><h2>Quand le planning change.</h2>
 {events.map(([title],i)=><button key={title} aria-pressed={i===event} onClick={()=>E(i)}>{title}</button>)}
 <div className="timeline" key={event}><strong>{events[event][1]}</strong><div>{events[event].slice(2).map((s,i)=><p key={s}><b>{['Sur place','Notre intervention','Votre suivi'][i]}</b><br/>{s}</p>)}</div></div>
 <button className="cta" onClick={()=>start(2,[0,0,1][event])}>Demander un renfort</button></section>
 <section id="famille"><small>Notre histoire</small><h2>De père en fils.</h2><blockquote>Une méthode apprise sur le terrain, transmise à la génération suivante.</blockquote><p>Le père d’Adam a passé des années à travailler la nuit sur le Bassin. Il a bâti sa réputation au fil des saisons, auprès de professionnels qui savaient pouvoir compter sur lui.</p><p>Avec KMA Activités, nous voulons transmettre ses méthodes aux équipes qui prendront le relais. Connaître chaque établissement, préparer la relève et prévenir le client dès que le programme change.</p></section>
 <section id="suivi"><small>Espace client · démonstration fictive</small><h2>Votre site en un coup d’œil.</h2><div className="panel"><h3>Camping des Pins</h3>{demo.map(([t],i)=><button key={t} aria-pressed={tab===i} onClick={()=>T(i)}>{t}</button>)}<div key={tab}>{demo[tab].slice(1).map(s=><p key={s}>{s}</p>)}</div></div></section>
 <section id="emploi"><small>Recrutement</small><h2>Travailler avec nous.</h2><p>À l’année ou en saison, indiquez vos disponibilités, votre expérience et les métiers qui vous intéressent.</p><button className="cta" onClick={()=>start(3)}>Proposer ma candidature</button></section>
 <footer>KMA Activités <a href="/saison-2027">Saison 2027</a><button onClick={()=>start(0)}>Demander une étude</button></footer>
 <dialog ref={ref}><button className="close" onClick={()=>ref.current?.close()} aria-label="Fermer">×</button><small>{modes[mode]}</small>
 {step===2?<><h3>Demande transmise</h3><p>Votre message a été envoyé à l’équipe. Aucun créneau n’est réservé à ce stade.</p></>:<form onSubmit={submit}>
 {!step?<><h3>{job?'Votre profil':urgent?'Quel renfort vous manque ?':'Votre établissement'}</h3>
 {jobs.map(([name],i)=><button type="button" key={name} aria-pressed={selected.includes(i)} onClick={()=>P(selected.includes(i)?selected.filter(x=>x!==i):[...selected,i])}>{name}</button>)}
 {!job&&!urgent&&<label>Établissement<select required value={values.site||''} onChange={e=>V({...values,site:e.target.value})}><option value="">Choisir</option>{['Camping','Hôtel','Résidence','Bureaux','Autre'].map(s=><option key={s}>{s}</option>)}</select></label>}
 {field('city','Commune')}{field('dates',job?'Disponibilités':urgent?'Date et heure souhaitées':'Période et fréquence')}
 {!job&&!urgent&&selected.map(i=>field('volume'+i,jobs[i][3]))}
 {job&&field('experience','Expérience et mobilité')}
 {!job&&!urgent&&field('keep','Ce que vous gardez en interne (facultatif)','text',false)}</>:<><h3>Votre première étude</h3><b>{values.site} · {values.city} · {values.dates}</b>{selected.map(i=><p key={i}>{values['volume'+i]} · {jobs[i][4]}</p>)}{values.keep&&<p>Votre équipe conserve : {values.keep}</p>}<p>Remplacements et coordination des renforts inclus. Faisabilité à confirmer ensemble.</p><button type="button" onClick={()=>S(0)}>Modifier</button></>}
 {(step===1||urgent||job)&&<>{field('name','Votre nom')}{field('phone','Téléphone','tel')}{!urgent&&field('email','E-mail','email')}<p>Vos coordonnées sont transmises à l’équipe KMA via AXIUM pour traiter cette demande.</p></>}
 <button disabled={busy} className="cta">{busy?'Envoi…':step||urgent||job?'Envoyer ma demande':'Voir mon étude'}</button><p role="alert">{error}</p></form>}
 </dialog></main>
}
