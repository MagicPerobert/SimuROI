# Simulateur d'économies MagicPallet : espace prospect + suivi

Une petite application Node.js + PostgreSQL, prête pour Railway.

- **`/`** : l'espace découverte du prospect (simulateur, menus verrouillés, demande de contact).
- **`/p/<lien>`** : lien personnel créé par vous. Le prospect est reconnu sans rien saisir.
- **`/admin`** : votre back office (mot de passe) : score d'intérêt, chronologie de chaque prospect, invitations, export CSV, suppression.

Tout ce que fait un prospect est enregistré dans PostgreSQL : pages vues, paramètres modifiés (avec l'ancienne et la nouvelle valeur), simulations, menus verrouillés cliqués, export, demandes de contact, temps actif, retours sur d'autres jours.

## Déployer sur Railway (≈ 10 minutes)

1. Mettez ce dossier dans un dépôt GitHub (privé de préférence).
2. Sur Railway : **New Project → Deploy from GitHub repo**, et choisissez le dépôt.
3. Dans le même projet : **+ New → Database → Add PostgreSQL**.
4. Ouvrez le service de l'application → **Variables** :
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}` (référence au plugin)
   - `ADMIN_PASSWORD` = un mot de passe long (**obligatoire**)
   - `ADMIN_USER` = `admin` (facultatif)
   - `PUBLIC_URL` = l'adresse publique, par exemple `https://espace.magicpallet.com`
   - `NOTIFY_WEBHOOK_URL` = un webhook Slack, Teams ou Make pour être alerté à chaque demande de contact (facultatif)
5. **Settings → Networking → Generate Domain** (ou *Custom Domain* pour `espace.magicpallet.com`).
6. Le schéma de base se crée tout seul au premier démarrage. Ouvrez `/admin`.

En ligne de commande : `railway init`, `railway add -d postgres`, `railway up`, puis les variables du point 4.

## Identification des visiteurs

À leur arrivée, les visiteurs non invités doivent renseigner **prénom, nom et société** (e-mail facultatif) avant d'accéder au simulateur. Leur activité est ensuite suivie dans `/admin`. Les prospects invités par lien personnel sont déjà connus et n'ont pas à le refaire.

## Reconnaissance des visiteurs

- Même navigateur : un cookie (`mp_vid`) reconnaît le visiteur pendant 12 mois, renouvelés à chaque visite. Il n'a pas à se ré-identifier.
- Autre navigateur, autre appareil, cookies effacés ou navigation privée : le visiteur ressaisit le petit formulaire, mais il est **retrouvé** (même e-mail, ou même prénom + nom + société) et rattaché à sa fiche existante : pas de doublon dans `/admin`.
- Deux homonymes de la même société avec des e-mails différents restent deux fiches distinctes.
- Les doublons créés avant cette règle ne sont pas fusionnés : supprimez-les depuis `/admin`.

## Simulations multiples

Un visiteur peut créer autant de simulations qu'il le souhaite (jusqu'à 30) : une par entité, par site ou par hypothèse. Il les nomme lui-même, puis les ouvre, les renomme, les duplique ou les supprime.

- **Dans la page** : une barre « Simulation » sous le titre permet de changer de simulation, d'en créer une nouvelle ou de renommer l'actuelle. Le menu de gauche ajoute « Nouvelle simulation » et « Mes simulations » sous « Simuler mes économies ». La page « Mes simulations » liste les cartes avec les palettes, les sites et le gain net de chacune.
- **Chaque lien garde ses propres valeurs** : les simulations sont rangées par prospect (identifiant public `sid`, dérivé de l'identifiant interne), et non plus par navigateur. Deux liens d'invitation ouverts dans le même navigateur ne se mélangent plus.
- **Sauvegarde** : dans le navigateur, et sur le serveur (table `scenarios`, enregistrement différé de 1,2 s). Un prospect qui revient sur un autre appareil retrouve ses simulations, dès qu'il s'identifie avec le même e-mail ou via son lien personnel.
- **Reprise de l'existant** : l'état d'un visiteur déjà venu devient sa première simulation, « Ma simulation », une seule fois par navigateur.
- **Back office** : la fiche prospect affiche « Simulations nommées » (une par simulation, avec le détail du calcul) et la liste des prospects indique le nombre de simulations nommées. La chronologie nomme la simulation concernée et trace les créations, renommages, suppressions et changements.
- **API visiteur** : `GET /api/scenarios`, `PUT /api/scenarios/:id` (création ou mise à jour, saisies nettoyées et bornées), `DELETE /api/scenarios/:id`. Un visiteur ne peut ni lire, ni modifier, ni supprimer les simulations d'un autre.
- **Export CSV** : le nom de la simulation figure dans le fichier et dans son nom.

## Première question : industriel ou distributeur

Le formulaire d'accueil commence par « Vous êtes… » : **Industriel ou producteur** (je livre la distribution et je récupère mes palettes) ou **Distributeur** (je restitue des palettes à mes fournisseurs). La réponse est obligatoire pour un visiteur anonyme. Elle fixe le type de sa première simulation, est enregistrée sur le prospect (colonne `kind`) et s'affiche dans le back office, dans la liste et sur la fiche.

- **Lien dédié aux distributeurs** : `https://simu.magicpallet.com/?mode=restitution` pré-sélectionne « Distributeur » (le visiteur peut changer). Aucune réponse n'est pré-sélectionnée sur le lien général.
- **Liens personnels** : « Nouvelle invitation » demande le type d'entreprise ; il est enregistré et le lien conserve le mode.
- **Même vocabulaire partout** : formulaire d'accueil, sélecteur de la page « Comment ça marche », création d'une simulation et badge « Distributeur » dans « Mes simulations ».
- Un prospect qui a les deux rôles crée une simulation de chaque type (menu « Nouvelle simulation »).

## Mode « restitution aux fournisseurs » (distributeurs)

Le simulateur a deux types de simulation. Le type par défaut est celui de l'industriel qui livre la distribution. Le second s'adresse à un distributeur qui restitue des palettes à ses fournisseurs, par livraisons dédiées (les mises à disposition sont hors périmètre du coût, mais leurs soldes se suivent dans le logiciel).

- **Quatre paramètres** : palettes restituées par an, nombre de sites, coût de transport ramené à la palette restituée (coût annuel total ÷ palettes livrées chez les fournisseurs), temps de suivi mensuel (× coût horaire, modifiable dans « Pour affiner »).
- **Coût MagicPallet** : relocalisation (même grille par palier de volume que le mode industriel) + abonnement logiciel (même grille par nombre de sites, toujours inclus, sans option). Pas de consolidation ni d'avance dans ce mode. Exemple : 495 000 palettes et 70 sites = 519 750 € + 10 800 € = 530 550 € par an, rentable dès 1,07 € par palette.
- **Ce qui change dans la page** : textes et libellés adaptés, jauge de 0,50 € à 3,50 €, pas de bandeau « fourchette habituelle » (aucune valeur de référence n'est affirmée), pas de Carrefour dans l'en-tête, pas de cadencier ni de stock, trois étapes au lieu de quatre. Le CO₂ évité garde les mêmes métriques (443 km évités par relocalisation × 1,06 kg de CO₂e par km).
- **Choisir le type** : à la création d'une simulation (menu « Nouvelle simulation »), ou par le lien : `https://simu.magicpallet.com/?mode=restitution` pour un visiteur anonyme, et `/p/<token>?mode=restitution` pour un lien personnel. Dans `/admin`, « Nouvelle invitation » propose le type et ajoute le paramètre au lien.
- **Chaque simulation garde son type** : « Mes simulations » affiche un badge « Restitution », la fiche prospect détaille le calcul propre à ce type, et la chronologie marque les saisies.

## Page « Comment ça marche »

Un bouton « Comment ça marche ? » en haut de la page du simulateur (à côté du sélecteur de simulation) ouvre une page pédagogique, faite de schémas animés plutôt que de texte.

- **Deux récits** : « Je livre la distribution » (industriel qui livre Carrefour) et « Je restitue des palettes à mes fournisseurs » (distributeur). Un sélecteur en haut de la page permet de passer de l'un à l'autre ; elle s'ouvre sur le type de la simulation en cours.
- **Contenu** : la situation d'aujourd'hui (un solde par couple, ou un camion et un solde par fournisseur), le solde unique avec MagicPallet, les trois étapes, le trajet des palettes (de bout en bout, ou échangées localement), puis « ce que ça change pour vous » avec deux boutons : simuler et en discuter.
- **Chiffres repris** : 443 km évités par complet (même valeur que le CO₂ du simulateur) et 40 km de distance moyenne à un lieu de besoin (formulation du mail à France Boissons : à valider avant de l'afficher à d'autres prospects). Les exemples de soldes sont étiquetés « Exemple ».
- **Accessibilité** : les animations (palettes qui circulent, barres qui se remplissent) sont désactivées si le visiteur demande moins de mouvement. La page est adaptée au mobile.
- **Suivi** : l'ouverture de la page et le changement de récit apparaissent dans la chronologie du prospect.
- **En mode restitution**, le menu de gauche n'affiche plus Carrefour : le groupe devient « Restitution aux fournisseurs ».

## Fiche prospect

La fiche d'un prospect affiche, pour sa dernière simulation, **toutes ses saisies** (volume, sites, coût facturé par ses transporteurs, heures de suivi, stock, achats d'urgence, palettes perdues, hypothèses) et le **détail du calcul** jusqu'au gain net. Chaque ligne « Simulation » de la chronologie rappelle le volume, les sites et le coût saisis.

## Demandes de recontact

Chaque demande (« En discuter ensemble », démonstration depuis un menu verrouillé, « Parler à un expert ») devient une entrée dans l'onglet **Demandes de recontact** de `/admin`, avec un statut : *À traiter*, *En cours*, *Traitée*.

- La carte donne le contact (lien pour appeler, lien pour écrire), le message, la dernière simulation du prospect et son niveau d'intérêt, un lien vers sa fiche et un champ de note interne enregistré automatiquement.
- Les demandes les plus anciennes non traitées passent en premier ; après 24 h sans traitement, leur ancienneté s'affiche en orange.
- Un compteur rouge apparaît dans le menu et dans le titre de l'onglet du navigateur ; la liste des prospects signale ceux qui ont une demande ouverte.
- Si `NOTIFY_WEBHOOK_URL` et `PUBLIC_URL` sont définis, la notification contient un lien direct vers `/admin#demandes`.
- Export : bouton « Exporter » (CSV des demandes). La suppression d'un prospect supprime ses demandes.
- Le blocage de 15 minutes ne compte plus que les refus de mot de passe (401), pas les erreurs ordinaires.

## Se connecter et se déconnecter

`/admin` demande l'identifiant et le mot de passe (`ADMIN_USER`, `ADMIN_PASSWORD`). Pour sortir : menu de compte en haut à droite → **Se déconnecter**. Si le navigateur garde la session (Safari, par exemple), fermez toutes ses fenêtres ou utilisez une fenêtre privée.

## Utilisation

- **Inviter un prospect** : `/admin` → *Nouvelle invitation* → copiez le lien et envoyez-le. Sa première visite affiche un message d'accueil avec l'information sur la conservation des données ; le suivi ne démarre qu'après son clic.
- **Lien générique** (sans invitation) : le prospect renseigne prénom et société avant d'accéder au simulateur.
- **Score d'intérêt** (0 à 100, détaillé dans chaque fiche) : simulations (jusqu'à 30), paramètres renseignés (15), retours un autre jour (20), menus verrouillés ouverts (15), temps actif (10), simulation enregistrée (10), demande de contact (25). Chaud ≥ 70, tiède ≥ 40.

## Données personnelles

- Cookie technique `mp_vid` (httpOnly, 1 an) pour reconnaître le prospect. Aucune adresse IP n'est stockée.
- Back office : blocage de 15 minutes après 5 identifiants erronés, depuis une même adresse.
- Suppression d'un prospect et de tout son historique : fiche → *Supprimer*. Suppression automatique après `RETENTION_DAYS` jours d'inactivité (365 par défaut).
- À faire valider par votre DPO : mention dans votre politique de confidentialité, base légale (intérêt légitime), durée de conservation.

## Logo Carrefour

Le logo Carrefour s'affiche à côté de la mention « Process intégré aux accords RSE de Carrefour ». Pour le retirer, mettre `logoCarrefour:false` dans `CFG` (`public/app.js`). À faire valider par Carrefour avant diffusion à des prospects.

## Exemple affiché à l'arrivée

Tant que le visiteur n'a pas saisi son coût de gestion palettes, le panneau de droite montre un gain *d'exemple*, étiqueté comme tel, calculé à `exempleGestion` (1,50 € par palette, milieu de la fourchette 1 € à 2 €). Pour changer la valeur ou la retirer (retour au seuil de rentabilité seul) : `exempleGestion:null` dans `CFG` (`public/app.js`). L'exemple n'apparaît que s'il est positif.

## Adapter la grille de prix

Tout est en haut de `public/app.js`, dans la constante `CFG` (paliers de relocalisation, de logiciel, de consolidation) et `DEF` (valeurs par défaut du simulateur).

## En local

```bash
cp .env.example .env     # puis renseignez DATABASE_URL et ADMIN_PASSWORD
npm install
npm start                # http://localhost:3000   (admin : /admin)
npm test                 # test d'intégration avec un PostgreSQL embarqué
```

## Structure

```
server.js          API, administration, lien personnel, purge
db/schema.sql      3 tables : prospects, visits, events (créées au démarrage)
public/            interface (index.html, app.js, app.css)
test/run.js        20 vérifications de bout en bout
```

## Intégrer plus tard dans votre SaaS

Les événements sont uniformes (`type` + `data`). Pour passer cette rubrique dans votre SaaS, seule la fonction d'envoi `Tr.flush` de `public/app.js` et les 4 routes `/api/*` sont à reprendre dans votre back-end.
