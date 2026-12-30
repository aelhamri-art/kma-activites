'use client'
import {useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {kh,brand} from './brand'
const services=kh?[
['Surveillance de sites','Campings et résidences','Définissons les plages de présence, les accès à contrôler et les consignes à transmettre à chaque relève.'],
['Événementiel','Concerts et réceptions','Du premier contrôle des invitations au départ du dernier invité, nos agents accompagnent les organisateurs et orientent le public.'],
['Commerces','Boutiques et galeries','Une présence adaptée aux heures de pointe pour prévenir les vols et intervenir avec discrétion.']]:
[['Accueil','Les arrivées du samedi','Nous accueillons les familles, remettons les clés et transmettons les demandes à votre équipe. Vous gardez la main sur les réservations.'],
['Veille de nuit','Les arrivées tardives','Après la fermeture de la réception, le veilleur accueille les retardataires et prépare la relève du matin. Service hôtelier sans mission de sécurité.'],
['Propreté','Entre deux séjours','Confiez-nous un étage, un secteur ou une partie des mobil-homes. Notre responsable répartit les tâches, contrôle le ménage et signale les logements prêts.']]
export default function Home(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [index,set]=useState(0),[job,role]=useState(false),[status,message]=useState(''),[step,go]=useState(0)
 function open(recruit=false){role(recruit);message('');go(0);dialog.current?.showModal()}
 useEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const mm=gsap.matchMedia()
 mm.add('(prefers-reduced-motion:no-preference)',()=>{
 gsap.from('h1 span',{yPercent:110,duration:1,stagger:.15,ease:'power4.out'})
 gsap.from('.cover',{scale:1.12,duration:2.4,ease:'power2.out'})
 gsap.to('.cover',{yPercent:18,scrollTrigger:{trigger:'header',start:'top top',end:'bottom top',scrub:true}})
 gsap.utils.toArray<HTMLElement>('section,article').forEach(el=>gsap.from(el.children,{opacity:0,y:48,stagger:.13,duration:.85,scrollTrigger:{trigger:el,start:'top 88%'}}))
 })
 return ()=>mm.revert()
 },[])
 async function send(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault()
 if(!step){go(1);return}
 message('Envoi…')
 try{const r=await fetch('/api/demandes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(e.currentTarget)),type:job?'Candidature':'Devis'})})
 if(!r.ok)throw Error()
 message('Demande enregistrée · '+(await r.json()).id.slice(0,8));go(2)
 }catch{message('Envoi indisponible. Vos informations restent dans ce formulaire.')}
 }
 return <main className={kh?'security':'hospitality'}>
 <header><div className="cover"/><nav><strong>{kh?'KH':'KMA'} <small>{kh?'Protection':'Activités'}</small></strong><div><a href="#services">Nos métiers</a><a href="#histoire">{kh?'L’agence':'Notre organisation'}</a><a href="#emploi">Recrutement</a></div><button onClick={()=>open()}>Demander un devis</button></nav>
 <div className="hero"><label>{kh?'Sécurité privée':'Hôtels & campings'} · Bassin d’Arcachon</label>
 <h1>{(kh?['Présence discrète.','Vigilance totale.']:['Votre saison,','en équipe.']).map(x=><i key={x}><span>{x}</span></i>)}</h1>
 <p>{kh?'Surveillance de sites, sécurité événementielle et protection des commerces.':'Nous prenons le relais à la réception, la nuit et entre deux séjours.'}</p>
 <a className="cta" href="#services">{kh?'Explorer nos missions':'Découvrir les services'}</a></div>
 <div className="strip">{services.map(([s],i)=><a key={s} onClick={()=>set(i)} href="#services">{s}</a>)}</div></header>
 <section id="services"><div><label>{kh?'Nos missions':'Services à la carte'}</label><h2>{kh?'Quel site protéger ?':'Où vous épauler ?'}</h2>
 {services.map(([s],i)=><button key={s} aria-pressed={i===index} onClick={()=>set(i)}>{s}</button>)}
 <h3>{services[index][1]}</h3><p>{services[index][2]}</p><button className="cta" onClick={()=>open()}>Décrire mon besoin</button></div><div className="scene" style={{backgroundPosition:index*50+'% center'}}/></section>
 <article id="histoire"><label>{kh?'Notre histoire':'Inclus dans chaque prestation'}</label><h2>{kh?'Le calme se transmet.':'Une absence le samedi matin ?'}</h2><p>{kh?'Notre fondateur a connu l’armée, puis trente ans à l’entrée des établissements de nuit. Il y a appris à repérer une tension avant qu’elle ne monte, à choisir ses mots et à garder son calme. C’est ce qu’il transmet aux équipes de KH Protection.':'Notre responsable reprend le planning, cherche un remplaçant et vous confirme la nouvelle organisation. Vous gardez le même interlocuteur pour suivre les interventions et les contrôles qualité.'}</p></article>
 <footer id="emploi"><strong>{brand}</strong><button onClick={()=>open(true)}>Rejoindre l’équipe</button><button onClick={()=>open()}>Demander un devis</button></footer>
 <dialog ref={dialog}><button className="close" aria-label="Fermer" onClick={()=>dialog.current?.close()}>×</button><h3>{job?'Candidature':'Demande de devis'}</h3>
 <form onSubmit={send} key={String(job)+index}><fieldset hidden={step!==0}>Métier<select name="service" defaultValue={services[index][0]}>{services.map(([s])=><option key={s}>{s}</option>)}</select>Commune<input required name="city" maxLength={100}/>{job?'Expérience et disponibilités':'Dates, horaires et besoins'}<textarea required name="details" maxLength={1500}/></fieldset>
 <fieldset hidden={step!==1} disabled={step!==1}>Nom<input required name="name" maxLength={100}/>E-mail<input required type="email" name="email" maxLength={180}/><p>Vos coordonnées servent à répondre à cette demande.</p></fieldset>
 {step===1&&<button type="button" onClick={()=>go(0)}>Retour</button>}{step<2&&<button className="cta" disabled={status==='Envoi…'}>{step?'Envoyer':'Continuer'}</button>}<p role="status">{status}</p></form></dialog></main>
}
