import Site from '../../site'
import {notFound} from 'next/navigation'
const names:Record<string,string>={'proprete':'Propreté professionnelle','veille-de-nuit':'Veille de nuit','serenite':'Agents de sérénité jour et nuit'}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:`${names[slug]||'Prestations'} | KMA Activités`}}
export function generateStaticParams(){return Object.keys(names).map(slug=>({slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!names[slug])notFound();return <Site service={slug}/>}
