# KMA Activités
Site Next.js, trois métiers, configurateur multi-parcours, simulation de continuité et démonstration de suivi. Les exemples et les visuels sont illustratifs. Les prestations sont confirmées au cas par cas.
   
## Développement
npm ci
npm run build
npm start

## Production
Render, avec PostgreSQL. Variables secrètes : DATABASE_URL, ADMIN_TOKEN. Sans connexion à la base, les formulaires retournent une erreur (aucune confirmation fictive). L'accès aux demandes est protégé par le jeton administrateur à /admin.
   
Les activités de sécurité privée sont exclues. Le site reste non indexable avant validation de l'entité, des mentions légales et des règles de confidentialité.
