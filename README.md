# Vote AG – AUNL

Vote anonyme en assemblée générale : QR code à l'écran, émargement sur le téléphone (avec procurations), vote par question, résultats en direct.

| Page | Usage |
|---|---|
| `/` | Votants (via le QR code) |
| `/ecran` | Vidéoprojecteur : QR code, présents, résultats |
| `/bureau` | Bureau : paramètres, import du fichier licenciés, questions, émargements, export CSV |

## Anonymat

À l'émargement, la base enregistre « X a émargé, N voix » d'un côté, et crée de l'autre un jeton de vote anonyme (seul son hash est stocké, sans date ni lien vers la personne). Les votes ne sont rattachés qu'au jeton.

Backend : fonctions SQL Supabase (`ag_*`), tables protégées par RLS, accès bureau par clé.
