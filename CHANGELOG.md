# Conventions du dossier

Minute Lasserré **4 E 46/417**. La vigne du 7 novembre 1890 est au lieu-dit les Viornes, commune de Naintré, 1 ha 48 a 34 ca, 3 300 F payés comptant, signature de Rodolphe Salis. [F] La Tour est adjugée le 17 avril 1890, command du 18, transcription volume 895 n° 44, 20 600 F. Fontanville, volume 903 n° 49, 19 007 F. [F] Louis est Pouyanne. La vente du 29 mars 1903 à Frédéric-Georges Lagrange est de 12 000 F, transcription du 9 avril, volume 1153 n° 61. Le registre 4 Q 1656 se lit en salle. [F] [ÀV] Julia Irénée Salis, épouse d’Adolphe Renaud, est à La Sablière en 1898. [F] [S]

Le *Guide Rosenwald* place Ruault à Pornichet en 1922, aux Ormes en 1925 et en 1928 [F]. Leniaud est chevalier le 5 juillet 1925. Cherigny a un arbre Geneanet [S]. Le décès de Baillet, à Paris en 1920, reste à lire dans les tables [ÀV].

Rodolphe de la case 298 est le fils de Benjamin Bachellier, négociant, époux le 26 septembre 1885 de Marie-Louise Pouyanne. Il meurt le 26 février 1896, elle le 29 juillet 1891. Le monument de Melle est celui de Jacques Bujault. L’acquéreur de mars 2026 n’est pas nommé. La chaîne est dans `histoire.html`.

La villa est le n° A 286. A 285 est la petite maison de Benjamin. La case 298 est le compte d’Anne-Élisabeth, puis de Rodolphe, 1885-86. La construction nouvelle entre au rôle en 1895.

## Onglets

L’ordre est fixe. Le libellé du menu et le fichier :

1. Accueil — `index.html`
2. L’histoire — `histoire.html` (le récit chronologique, seule chaîne complète)
3. La question Salis — `salis.html`
4. Propriétaires — `proprietaires.html` (l’arbre, puis une fiche par personne)
5. Les pièces — `pieces.html`
6. Parcelles — `parcelles.html`
7. Architecture — `architecture.html`
8. Urbanisme — `urbanisme.html`
9. Risques — `risques.html`
10. Travaux — `travaux.html`
11. Archives — `archives.html` (les demandes, le glossaire, les pistes écartées)

`actes.html`, `foncier.html`, `recherche.html` et `a-verifier.html` ne sont plus des onglets. Ce sont des renvois vers la page qui les remplace. Le menu est le bloc `<nav class="site-tabs">`, identique sur les onze pages, avec `is-active` sur l’onglet de la page.

Urbanisme, Risques et Travaux s’ouvrent par un encadré « ce que l’histoire change pour le projet ».

## Tags

- **[F]** un fait lu sur une pièce, une archive ou une donnée publique, avec le lien ou l’extrait.
- **[S]** une source secondaire, une tradition rapportée, ou un calcul.
- **[H]** une hypothèse. On dit à partir de quoi on la forme.
- **[ÀV]** une lecture incertaine, ou une pièce encore à ouvrir.

Une graphie douteuse reste douteuse. On n’invente pas un volume, une case, une distance, une URL ou une citation. La mutation de mars 2026 se traite comme un fait de sol (date, parcelles, surfaces), sans fiche de personne. On ne publie pas de coordonnées privées. On ne contacte personne.

Le corps de la villa est sur AB 237, au n° 13 : la base adresse nationale et le plan cadastral le disent [F]. Les demandes de valeurs foncières attachent les locaux à AB 236 à cause de l’invariant fiscal de l’ancien AB 86 [F] ; le partage porte / cèdre / annexes est [S]. L’unité de 2026 est AB 73, 87, 88, 89, 90, 236 et 237 (2 685 m²). AB 73 fait sept ares soixante-dix centiares (770 m²). L’acte Aubron est du 13 décembre 1958. Le volume de Rodolphe Salis est 97. Les dates du répertoire sont des dates de transcription. 7bre est septembre, 9bre est novembre. La troisième ligne de la case 148, 3 300 francs, transcrite le 14 novembre 1890, est la vigne de Naintré, au lieu-dit les Viornes. « Art déco » ne vient pas du plan local d’urbanisme. Le « Rodolphe Bachelier » de Flohic est le fils du serrurier, négociant. « Qui ne serait autre que Salis » reste la réserve du livre.

## Sources

Les pièces lues sont dans `docs/sources/`. Les extraits montrés à côté des phrases sont dans `docs/sources/extraits/`. Une affirmation qui repose sur une pièce montre l’extrait, la phrase recopiée et la page. On clique l’image pour l’agrandir. Une affirmation qui repose sur une page du web donne l’adresse précise et la phrase citée.

Notice Flohic lue le 4 décembre 2026 : *Le patrimoine des communes de la Vienne*, ISBN 2-84234-128-7, tome I, p. 276-283, notice « Villa Caroline » p. 282. Inventaire publié, donc [S]. Extraits : `docs/sources/extraits/flohic-2002_*`. Le « Rodolphe Bachelier, négociant à Paris » de la notice est le fils du serrurier. Les cultures sont dans `docs/sources/extraits/2026-12-10/`.

L’acte de 1951 (`1951-07-29_Vente_LENIAUD_a_AUDY.pdf`) est une expédition notariale du dossier de titres, numérisée le 13 octobre 2025 (Aspose), avec l’acte Aubron scanné le même jour (RICOH) et la note de servitudes d’Antoine Riche du 15 octobre 2025. Provenance : `pieces.html#provenance`. Les cotes encore fermées : `archives.html#ouvert`. La minute Percevault de 1951 est communicable depuis le 29 juillet 2026.

Les transcriptions 895/44, 903/49, 1055/15 sont lues. Le volume 1153 n° 61 est daté et chiffré par les deux répertoires ; le registre 4 Q 1656 se lit en salle : `archives.html#ouvert`. Cases et parcelles : `archives.html#pas-de-cadastre-cases`. L’arbre des personnes : `proprietaires.html`.

Le glossaire unique est `archives.html#glossaire`. Un nom de personne mène à sa fiche dans `proprietaires.html`. La fiche mène au passage du récit et à la pièce.

## Style

Français, en phrases et en paragraphes. On dit pourquoi le fait compte et à quoi il se rattache. Les sigles sont expliqués à la première occurrence et dans le glossaire. Les styles communs sont dans `assets/site.css`. Le script commun est `assets/site.js`.

La Tour, Fontanville, les Viornes et la vente de 1903 sont lus. Restent ouverts le registre 4 Q 1656, la déclaration 3 Q de 1897, la minute Dufour du 5 août 1885, et la liste de `archives.html#ouvert`. On n’invente pas un maillon.
