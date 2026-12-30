import './style.css'
import {brand} from './brand'
export const metadata={title:brand,robots:{index:false,follow:false}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}
