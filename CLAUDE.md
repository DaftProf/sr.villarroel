# Règles du dépôt (site d'espagnol de M. Villarroel)

## Fiches de l'Espace prof : toujours chiffrées
- Toutes les pages `docs/Prof/*.html` et `*_prof.html` sont publiées **chiffrées** (AES-GCM).
  Une page en clair dans ces emplacements est une fuite : le dépôt et le site sont publics.
- Pour ajouter ou modifier une fiche prof :
  1. (modification) la déchiffrer : `CODE_PROF='…' python3 outils/chiffrer_prof.py --dechiffrer chemin.html`
  2. faire la modification ;
  3. la chiffrer : `CODE_PROF='…' python3 outils/chiffrer_prof.py chemin.html`
     (sans chemin, le script chiffre toutes les fiches prof encore en clair).
- Le code professeur n'est **jamais** écrit dans le dépôt : demander le code à M. Villarroel.
  Seuls `SITE.codeProf` (empreinte) et `SITE.selProf` (sel) sont dans `contenu.js`.
- Ne jamais publier sur le site un sujet d'évaluation, un corrigé ou des notes : ils restent dans le Drive.

## Listes d'élèves
- `outils/Grupos_de_clase.html` : listes chiffrées (ENC_LISTES) avec le code professeur. Jamais de nom d'élève en clair.

## Historique réécrit le 3 décembre 2026
- L'historique a été réécrit pour effacer les anciennes fiches prof en clair.
- Une copie du dépôt faite **avant** cette date est obsolète : si un `git push` est refusé, **refaire un clone neuf**.
  Ne jamais fusionner (`git pull`, `merge`, `push --force`) depuis une ancienne copie : cela remettrait les fiches en clair dans l'historique.
