# Conventions du dossier

Mise à jour du 2 décembre 2026. La maison est **AB 237** (ex-AB 86). AB 143 est la parcelle voisine. On ne la cite que pour expliquer l’erreur ancienne ou pour décrire le voisin (piscine, 366 m²).

## Onglets

L’ordre est fixe. Le libellé visible et le fichier :

1. Accueil — `index.html`
2. Histoire — `histoire.html`
3. Propriétaires & généalogie — `proprietaires.html`
4. Actes & hypothèques — `actes.html`
5. Parcelles — `foncier.html` (le nom de fichier ne change pas : les ancres anciennes pointent dessus)
6. Architecture — `architecture.html`
7. Urbanisme — `urbanisme.html`
8. Risques — `risques.html`
9. Travaux — `travaux.html`
10. Archives & recherche — `archives.html`
11. À vérifier — `a-verifier.html`

`recherche.html` reste une page réelle. Son menu marque « Archives & recherche ». On n’en fait pas un douzième onglet.

Le menu est le bloc `<nav class="site-tabs">` de chaque page. Une page nouvelle reprend ce bloc, avec `is-active` sur son onglet.

## Tags

Chaque affirmation porte un tag et une source.

- **[F]** fait lu sur une pièce, une archive ou une donnée ouverte, avec lien.
- **[S]** source secondaire, tradition rapportée, ou calcul sur une donnée ouverte.
- **[H]** hypothèse. On ne la présente pas comme un fait.
- **[ÀV]** lecture incertaine, ou pièce encore à ouvrir.

Une graphie douteuse garde son `[?]`. On n’invente pas un volume, une case, une distance ou un nom qui n’est pas sur la pièce. Les acquéreurs de mars 2026 restent « identité non publiée ». On ne publie pas de coordonnées privées.

## Sources

Les pièces lues sont dans `docs/sources/` :

- `1951-07-29_Vente_LENIAUD_a_AUDY.pdf`
- `Vente_CTS_AUBRON_a_AUDY.pdf`
- `ANF_2025_04756194.pdf`
- `Note_servitudes_titres_anterieurs.pdf`
- `Hypotheque_Salis_1.jpg`, `Hypotheque_Salis_2.png`, `Hypotheque_Salis_table_volumes_cases.png`
- `transcriptions.md` — lecture suivie
- `thumbs/` — vignettes des PDF, pour les cartes d’`actes.html`

Une page qui cite une pièce la lie, avec sa date et sa nature. La galerie est `actes.html#pieces`. L’arbre des propriétaires, `proprietaires.html#arbre`, lie chaque maillon à la pièce qui le nomme. La branche Salis est séparée de la chaîne de la villa : le répertoire cite des personnes, pas des parcelles.

## Compléments du 2 décembre 2026, après-midi

- Suzanne Salis : vol. 128 case 543, « divorcée de Clerte Albert ». Le 138 de la première transcription est une erreur de lecture.
- Notaire : Mahoudeau, pas Maboudeau. Me Daniel Couty (1884-1923) n’est pas l’architecte Alexandre Couty.
- Architecte : Fernand Milord, pas Ferdinand. Garderie des Ormes (Archives d’Argenson, C 55-3). Pas d’attribution de la villa.
- Les bornes de dates des volumes 113, 125 et 128 sont déduites de l’état civil : tag [S].
- Julie Contreau et le notaire Joseph-Hilaire Contreau : parenté [H] seulement.
- Les registres 4 Q de Châtellerault ont été ouverts ensuite. La liste de ce qui reste en salle est dans `actes.html#hypotheques`.
- Plan cadastral : Archives d’Argenson, C 55-1 (section A, 1831, mise à jour 1958).
- « Ou Sahli » est une autre graphie de Salis, pas le nom de Marie Rosa. Elle reste femme Sorgen, née à Boujean / Boujouan / Bonzingen, le même lieu.
- Les clichés Salis sont la table alphabétique du répertoire, pas les transcriptions. Même bureau que la villa (Châtellerault) : Les Ormes et Naintré. Cases prouvées, parcelles non lues. Achats déjà établis : vigne de 1890 et Tour de 1892. La villa s’arrête à Fauyaume, 29 mars 1903. Les cases 113 (1897-1902) sont l’endroit où chercher une vente des héritiers.
- La page Salis est 4 Q 48, vue 10. Le volume de Rodolphe est 97, case 148 (4 Q 153) : trois achats en 1890, pas la vigne du 7 novembre ni la Tour. Le 29 juin 1898, vente commune des cases 294, 296, 297 et 298, transcription 1055 n° 15, 38 100 F (4 Q 169). L’immeuble n’est pas nommé. La transcription se lit en salle.
- Le cliché « ou Sahli » n’est pas la vue 10. C’est une autre ouverture, deux lignes (Rodolphe, homme de lettres ; Marie Rosa), volume et case hors cadre. 4 Q 47, où un nom Sahli se classerait, n’a pas de compte Sahli.
- Les ouvertures lues sont enregistrées : 4 Q 48 vue 10, 4 Q 153 vue 53, 4 Q 169 vues 100 et 101, et la page entière de la vue 37 Lasserré. Elles sont montrées à côté du passage qui s’en sert.
- Autour de cette page : 4 Q 48 vues 9 (Salineau) et 11 (Sallard) ; 4 Q 47 vues 172 (Sager) et 175 (Saguin, puis Saigle, pas de Sahli). La récapitulation de 1906 est la vue 24. L’acte de 1951 montre sa page de désignation et la page où l’origine s’arrête. L’acte de 1958 montre la page d’AB 73.
- Matrices des Ormes : 4 P 2781 vue 12 porte les n° 284-297 de la section A en 1832, dont 289, 293 et 294. Les matrices 4 P 2782-2785 sont en ligne et non lues au nom. AB 86 est dans 1087 W 249-251, pas en ligne. La minute de 1890 est 4 E 46/417, pas la vue 37.

## Style

Français, sobre. Les styles communs sont dans `assets/site.css` (`.tag-f`, `.tag-s`, `.tag-h`, `.tag-av`, `.src-card`, `.own`). Le script commun est `assets/site.js`.
