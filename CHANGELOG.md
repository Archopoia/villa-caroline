# Conventions du dossier

Réécriture du 2 décembre 2026. Le site est un seul récit, en onze onglets. La chaîne des propriétaires n’est écrite en entier que dans `histoire.html`. Les autres pages renvoient à ce récit, aux fiches et aux pièces.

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

Une graphie douteuse reste douteuse. On n’invente pas un volume, une case, une distance, une URL ou une citation. Les acquéreurs de mars 2026 restent non nommés. On ne publie pas de coordonnées privées. On ne contacte personne.

La maison sur AB 237 est une déduction [S] : les demandes de valeurs foncières attachent les bâtiments à AB 236. L’unité de 2026 est AB 73, 87, 88, 89, 90, 236 et 237 (2 685 m²). AB 73 fait sept ares soixante-dix centiares (770 m²). L’acte Aubron est du 13 décembre 1958. Le volume de Rodolphe est 97. Les dates du répertoire sont des dates de transcription. 7bre est septembre, 9bre est novembre. La troisième ligne de la case 148, 3 300 francs, transcrite le 14 novembre 1890, est la vigne de Naintré (minute 4 E 46/417 et répertoire n° 676 : lieu-dit « les Viornes », 1 ha 48 a 34 c — une première lecture « les Ormes » était fautive). « Art déco » ne vient pas du plan local d’urbanisme.

## Sources

Les pièces lues sont dans `docs/sources/`. Les extraits montrés à côté des phrases sont dans `docs/sources/extraits/`. Une affirmation qui repose sur une pièce montre l’extrait, la phrase recopiée et la page. On clique l’image pour l’agrandir. Une affirmation qui repose sur une page du web donne l’adresse précise et la phrase citée.

Notice Flohic lue le 4 décembre 2026 : *Le patrimoine des communes de la Vienne*, ISBN 2-84234-128-7, tome I, p. 276-283, notice « Villa Caroline » p. 282. Inventaire publié, donc [S], sauf citation d’une pièce — il n’y en a pas. Extraits : `docs/sources/extraits/flohic-2002_*`. Le « Rodolphe Bachelier, négociant à Paris » de la notice n’est pas Bachelier Benjamin Robin.

Minute Lasserré **4 E 46/417** (vente Beaupoil → Salis, 7 nov. 1890) reçue le 4 décembre 2026 via Ligeo 6681. Fichiers : `docs/sources/4E46_417_1890-11-07_vente_Beaupoil_Salis_p{1,2,3}.jpg`. Transcription : `docs/sources/transcriptions.md` § 8. Ne touche pas la villa.

Le vendeur de 1903 : la matrice écrit **Pouyanne** Louis (pas Pouyaume / Fauyaume). Table 4 Q 44 : Pouyanne Louis, étudiant, Paris → vol. 115 case 226 — à ouvrir. Recherches multi-graphies (Pouyanne / Pouyaume / Fauyaume / Fouyaume / Fauyanne / Fouyanne) du 4 décembre 2026 : seules les pièces Pouyanne tiennent ; candidat [H] = teinturier Louis Pouyanne né 1876 (mariage Cuverville, décès 1953 Clichy) — profession et adresses encore ouvertes.

L’acte de 1951 (`1951-07-29_Vente_LENIAUD_a_AUDY.pdf`) est une expédition notariale du dossier de titres, numérisée le 13 octobre 2025 (Aspose), avec l’acte Aubron scanné le même jour (RICOH) et la note de servitudes d’Antoine Riche du 15 octobre 2025. Provenance : `pieces.html#provenance`. Méthodes, lettres types et tableau des volumes : `archives.html#methodes`. La minute Percevault de 1951 est communicable depuis le 29 juillet 2026.

Mode d’emploi pour ouvrir les transcriptions 895/44, 903/49, 1055/15, 1154/61 et les matrices A 287–295 : `archives.html#ouvrir`. Cases (hypothèques ou matrice) ≠ parcelles cadastrales : `archives.html#pas-de-cadastre-cases`. Carte humanisée des liens (ventes, cases, parcelles, propriétaires — prouvé / ouvert / non lié) : `archives.html#liens`.

Le glossaire unique est `archives.html#glossaire`. Un nom de personne mène à sa fiche dans `proprietaires.html`. La fiche mène au passage du récit et à la pièce.

## Style

Français, en phrases et en paragraphes. On dit pourquoi le fait compte et à quoi il se rattache. Les sigles sont expliqués à la première occurrence et dans le glossaire. Les styles communs sont dans `assets/site.css`. Le script commun est `assets/site.js`.

Le trou d’avant 1903 reste ouvert tant que la transcription 1154 n° 61 et les deux acquisitions muettes de 1890 (895 n° 44, 903 n° 49) n’ont pas été lues. On n’invente pas un maillon. On ne ferme pas non plus ce qui n’est pas lu.
