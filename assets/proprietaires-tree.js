/* Graphe des personnes, des lieux et des goûts. Page Propriétaires. */
(function () {
  var NW = 172;
  var NH = 62;
  var W = 1160;
  var H = 1180;

  var CLUSTER = {
    famille: "La famille",
    lieu: "Châtellerault",
    paris: "Paris",
    art: "Le décor",
    cercle: "Le cercle",
  };

  var NODES = [
    { id: "ormes", label: "Les Ormes", sub: "14 mars 1847", cluster: "lieu", x: 8, y: 26, href: "#rodolphe-bachellier", blurb: "Rodolphe naît ici, dans la maison de son père. La villa s’élèvera sur le n° A 286, le bien des Babin." },
    { id: "mineur", label: "Châtellerault", sub: "mineur en 1861", cluster: "lieu", x: 200, y: 26, href: "#rodolphe-bachellier", blurb: "À quatorze ans, Rodolphe est mineur à Châtellerault. C’est la ville de Salis, et celle où Lagrange épousera Juliette Milord." },
    { id: "territoriale", label: "69e territorial", sub: "1877 · 1878", cluster: "lieu", x: 392, y: 26, href: "#rodolphe-bachellier", blurb: "Sous-lieutenant, puis révoqué au printemps 1878 avec les officiers républicains de Châtellerault." },
    { id: "confiserie", label: "Confiserie Salis", sub: "rue du Cheval-Blanc", cluster: "lieu", x: 584, y: 26, href: "salis.html", blurb: "Louis Salis-Caussin, confiseur et limonadier, tient boutique au 14, rue du Cheval-Blanc." },
    { id: "boucher", label: "Bachelier-Rouet", sub: "boucher, voisin", cluster: "lieu", x: 776, y: 26, href: "#rodolphe-bachellier", blurb: "En 1886 la boucherie Bachelier-Rouet s’installe entre la charcuterie Frappier et la confiserie Salis." },
    { id: "rsalis", label: "Rodolphe Salis", sub: "Chat Noir, 1851", cluster: "lieu", x: 8, y: 104, href: "salis.html#tour-1890", blurb: "Né à Châtellerault le 29 mai 1851, fondateur du Chat Noir. Le 18 avril 1890 la Tour lui est déclarée. Au cabaret il dit : « Je vais à Naintré, dans mon donjon ». La carte Robuchon, 5 FI 3005, garde son nom sur le château. Le 7 novembre il paie comptant la vigne des Viornes, et il signe." },
    { id: "beaupoil", label: "Fernand Beaupoil", sub: "la Tour, 1890", cluster: "lieu", x: 200, y: 104, href: "salis.html#tour-1890", blurb: "Propriétaire de la Tour de Naintré, avec Marie-Alexandrine-Laure Pingault. Le 17 avril 1890 le château est adjugé, le command du lendemain est pour Salis, et le 7 novembre ils vendent la vigne des Viornes. Julie Contreau, grand-mère de Salis, est fille de Marie Louise Beaupoil." },
    { id: "roulleau", label: "Jules Roulleau", sub: "statuaire, 1891", cluster: "art", x: 392, y: 566, href: "salis.html#roulleau", blurb: "L’ami qui déclare la mort de Marie-Louise le 30 juillet 1891 : statuaire, chevalier, 1, rue Rennequin. Il sculpte avec Deglane." },
    { id: "deglane", label: "Henri Deglane", sub: "villa, 1890", cluster: "art", x: 584, y: 566, href: "architecture.html#deglane", blurb: "AGORHA lui donne une villa aux Ormes en 1890. Flohic donne celle-ci, en 1891, pour Rodolphe Bachellier." },
    { id: "etienne", label: "Étienne-Marcel", sub: "n° 33, en 1885", cluster: "paris", x: 8, y: 206, href: "#rodolphe-bachellier", blurb: "Le jour du mariage, Rodolphe est négociant, 33, rue Étienne-Marcel." },
    { id: "qsept", label: "Quatre-Septembre", sub: "n° 17, en 1885", cluster: "paris", x: 200, y: 206, href: "#marie-louise-pouyanne", blurb: "Marie-Louise est négociante, 17, rue du Quatre-Septembre, quand elle épouse Rodolphe." },
    { id: "paix", label: "Rue de la Paix", sub: "n° 4, les modes", cluster: "paris", x: 392, y: 206, href: "#marie-louise-pouyanne", blurb: "« Pouyanne (Mme), modes », au n° 4, à deux portes de Worth. Elle y meurt. Il y meurt cinq ans plus tard." },
    { id: "stdenis", label: "Bd Saint-Denis", sub: "n° 16, liquidateur", cluster: "paris", x: 584, y: 206, href: "#georges-lagrange", blurb: "L’étude de Frédéric-Georges Lagrange, liquidateur. Louis Pouyanne y est clerc. C’est de là que la maison revient dans la famille." },
    { id: "therese", label: "Rue Thérèse", sub: "n° 9, arbitre", cluster: "paris", x: 776, y: 206, href: "#georges-lagrange", blurb: "Arbitre expert, 9, rue Thérèse : c’est l’adresse du propriétaire de 1903 à 1919." },
    { id: "rabelais", label: "Les vitraux", sub: "Rabelais", cluster: "art", x: 8, y: 306, href: "#marie-louise-pouyanne", blurb: "« Tenez-vous joyeulx », « Beuvez du meilleur » : la Pantagruéline Prognostication, dans la salle à manger." },
    { id: "voltaire", label: "Le plafond", sub: "Voltaire, l’Amour", cluster: "art", x: 200, y: 306, href: "#marie-louise-pouyanne", blurb: "« Qui que tu sois, voici ton maître. Il l’est, le fut, ou le doit être. »" },
    { id: "mono", label: "Monogramme B", sub: "la façade", cluster: "art", x: 392, y: 306, href: "#rodolphe-bachellier", blurb: "Un grand B carrelé sur la façade : Bachellier, et la maison qu’il offre." },
    { id: "pigeon", label: "Le pigeonnier", sub: "T’ang Haywen", cluster: "art", x: 584, y: 306, href: "#raymond-audy", blurb: "T’ang peint ici une femme brune à sa table. Le tableau reste plus de quarante ans dans la salle à manger." },
    { id: "scene", label: "La scène", sub: "1959 · 1960", cluster: "art", x: 776, y: 306, href: "#caroline-walde", blurb: "Caroline Waldé joue à l’Œuvre en 1959 et au Poche-Montparnasse en 1960. Raymond la rencontre au théâtre." },
    { id: "babin", label: "Jean Babin", sub: "A 286, en 1831", cluster: "famille", x: 8, y: 406, href: "#jean-babin", blurb: "En 1831 il tient la maison du n° A 286, sept ouvertures, et le jardin du 287." },
    { id: "elisabeth", label: "Anne-Élisabeth", sub: "née Babin, 1816", cluster: "famille", x: 200, y: 406, href: "#elisabeth-babin", blurb: "Fille de Jean Babin et d’Anne Goujon, née aux Ormes le 24 mai 1816. La case 298 est à son nom avant Rodolphe." },
    { id: "roy", label: "Charles-Adolphe Roy", sub: "marié en 1837", cluster: "famille", x: 392, y: 406, href: "#elisabeth-babin", blurb: "Il épouse Anne-Élisabeth Babin aux Ormes, le 14 août 1837. La maison reste dans la famille jusqu’en 1885." },
    { id: "pierre", label: "Pierre Pouyanne", sub: "serrurier, Niort", cluster: "famille", x: 584, y: 406, href: "#marie-louise-pouyanne", blurb: "Père de Marie-Louise, serrurier puis entrepreneur de serrurerie, demeurant à Niort." },
    { id: "mainson", label: "Jeanne Élisa Mainson", sub: "le Vésinet", cluster: "famille", x: 776, y: 406, href: "#marie-louise-pouyanne", blurb: "Mère de Marie-Louise. En 1885 elle demeure au Vésinet. En 1891 elle est rue de la Paix, auprès de sa fille." },
    { id: "benjamin", label: "Benjamin Bachellier", sub: "serrurier, 1812", cluster: "famille", x: 8, y: 486, href: "#rodolphe-bachellier", blurb: "Alexandre-Benjamin, serrurier aux Ormes, né le 17 février 1812. Il tient la petite maison du n° A 285, pas la villa." },
    { id: "pauline", label: "Pauline Robin", sub: "morte en 1870", cluster: "famille", x: 200, y: 486, href: "#rodolphe-bachellier", blurb: "Pauline Adrienne Robin, épouse du serrurier. Rodolphe déclare sa mort le 3 avril 1870." },
    { id: "rodolphe", label: "Rodolphe Bachellier", sub: "1847 · 1896", cluster: "famille", x: 392, y: 486, href: "#rodolphe-bachellier", blurb: "Le fils du serrurier. Il achète le n° A 286 en 1885 et le bâtit pour Marie-Louise." },
    { id: "ml", label: "Marie-Louise Pouyanne", sub: "1852 · 1891", cluster: "famille", x: 584, y: 486, href: "#marie-louise-pouyanne", blurb: "Modiste de la rue de la Paix. La villa porte son prénom. Elle meurt le 29 juillet 1891, à l’achèvement." },
    { id: "louis", label: "Louis Pouyanne", sub: "le fils, 1900", cluster: "famille", x: 776, y: 486, href: "#louis-pouyanne", blurb: "Né le 7 octobre 1876, père non dénommé. Sa mère le reconnaît en 1877. En 1900 la villa et la maison de Benjamin sont à lui. En 1903 il fonde la teinturerie de l’avenue de l’Alma. Les papiers des onze maisons sont aux Archives de Paris, D28J 1-90." },
    { id: "lagrange", label: "Frédéric-Georges", sub: "Lagrange, 1903", cluster: "famille", x: 8, y: 566, href: "#georges-lagrange", blurb: "Frédéric-Georges Lagrange, cousin de Marie-Louise. Le 9 avril 1903 la villa lui est transcrite, volume 1153, n° 61, 12 000 F. Le 7 novembre 1912, une autre acquisition, volume 1247, n° 53, 4 500 F." },
    { id: "milord", label: "Juliette Milord", sub: "épouse, 1888", cluster: "famille", x: 200, y: 566, href: "#juliette-milord", blurb: "Juliette Aline Léa Milord, née à Angles-sur-l’Anglin le 29 décembre 1864, fille de Léa Robin. Veuve, elle vend en 1920 avec leur fille." },
    { id: "lea", label: "Léa Robin", sub: "mère de Juliette", cluster: "famille", x: 776, y: 566, href: "#juliette-milord", blurb: "Née en 1835. Mère de Juliette Milord. Le nom de Robin est celui de Pauline, mère de Rodolphe : le cousinage que les actes nomment déjà." },
    { id: "baillet", label: "Baillet", sub: "1920 · Bertin", cluster: "cercle", x: 8, y: 668, href: "#baillet", blurb: "Alphonse Georges Baillet, dit Baillet-Bertin, achète le 17 juin 1920. Il meurt à Paris le 4 décembre. Sa veuve, née Bertin, reçoit la maison." },
    { id: "schwab", label: "Schwab frères", sub: "1923, Messine", cluster: "cercle", x: 200, y: 668, href: "#schwab", blurb: "Marchands de biens. En août 1923 ils offrent « une belle villa aux Ormes, avec petit parc, près la Vienne »." },
    { id: "ruault", label: "Dr Paul-Édouard Ruault", sub: "thèse 1907", cluster: "cercle", x: 392, y: 668, href: "#paul-ruault", blurb: "Médecin, thèse de Paris en 1907. Il réunit la maison et le surplus en mars 1924, et les tient jusqu’en 1928." },
    { id: "cherigny", label: "Octave Cherigny", sub: "né aux Ormes, 1876", cluster: "cercle", x: 584, y: 668, href: "#octave-cherigny", blurb: "Octave Ambroise Cherigny, né aux Ormes en 1876, et Dalila Éléonore Boucq. Propriétaires de 1928 à 1941." },
    { id: "leniaud", label: "Louis Leniaud", sub: "1895 · 1978", cluster: "cercle", x: 776, y: 668, href: "#louis-leniaud", blurb: "Professeur, normalien, cinq citations, la Légion d’honneur. La villa est à lui de 1941 à 1951. Grand-père de Jean-Michel Leniaud." },
    { id: "jm", label: "Jean-Michel Leniaud", sub: "le petit-fils", cluster: "cercle", x: 8, y: 748, href: "#louis-leniaud", blurb: "Historien de l’architecture, directeur de l’École des chartes de 2011 à 2016. Petit-fils de Louis." },
    { id: "audy", label: "Armand et Yvette", sub: "1951 · 1991", cluster: "cercle", x: 200, y: 748, href: "#armand-audy", blurb: "Armand Audy et Yvette Lepage achètent le 29 juillet 1951. Elle meurt à Châtellerault le 22 juin 1991." },
    { id: "raymond", label: "Raymond Audy", sub: "publiciste, 1932", cluster: "cercle", x: 392, y: 748, href: "#raymond-audy", blurb: "Fils d’Armand et d’Yvette. Publiciste, ami de T’ang Haywen, époux de Caroline Waldé." },
    { id: "caroline", label: "Caroline Waldé", sub: "comédienne", cluster: "cercle", x: 584, y: 748, href: "#caroline-walde", blurb: "Comédienne. La maison prend son prénom : Villa Caroline." },
    { id: "tang", label: "T’ang Haywen", sub: "1927 · 1991", cluster: "cercle", x: 776, y: 748, href: "#raymond-audy", blurb: "Peintre. L’ami le plus proche de Raymond. La famille Audy-Waldé le soigne jusqu’à sa mort, le 9 septembre 1991." },
    { id: "fabrice", label: "Fabrice Audy", sub: "le nom, 2020", cluster: "cercle", x: 8, y: 828, href: "#fabrice-audy", blurb: "Il raconte en 2020 une maison dans la famille depuis soixante-dix ans, baptisée pour sa mère, et qui s’appelait Villa Marie-Louise." },
    { id: "vente", label: "Vente de 2026", sub: "17 mars · 345 000 €", cluster: "cercle", x: 200, y: 828, href: "#vente-2026", blurb: "Sept parcelles, 345 000 €. La maison quitte les Audy. L’acquéreur n’est pas nommé au fichier public." },
    { id: "cuverville", label: "Louise A. Cuverville", sub: "épouse, 1903", cluster: "famille", x: 968, y: 486, href: "#louis-pouyanne", blurb: "Louise Alice Cuverville. Louis l’épouse à Vincennes le 1er mai 1903. La mention est en marge de l’acte 1364." },
    { id: "eet", label: "École, Équité", sub: "Travailleurs, 1887", cluster: "paris", x: 392, y: 104, href: "salis.html#loges", blurb: "Le Tout-Paris maçonnique, 1896 : Salis, limonadier, 12, rue de Laval. École, Équité, Travailleurs. (Pl. 1887.)" },
    { id: "union", label: "Union et Persévérance", sub: "B. H. 1891", cluster: "paris", x: 584, y: 104, href: "salis.html#loges", blurb: "Gabriel Salis, cabaretier, 28, avenue Trudaine. (B. H. 1891.) Henri Salis, même adresse. (B. H. 1892.)" },
    { id: "disciples", label: "Disciples du Progrès", sub: "Pl. 1887", cluster: "paris", x: 776, y: 104, href: "salis.html#loges", blurb: "Roulleau (Jules-Pierre), sculpteur, 1, rue Rennequin. Disciples du Progrès. (Pl. 1887.)" },
    { id: "avenir", label: "L’Avenir", sub: "loge, Châtellerault", cluster: "lieu", x: 968, y: 26, href: "salis.html#loges", blurb: "La loge du Grand Orient à Châtellerault." },
    { id: "gsalis", label: "Gabriel Salis", sub: "l’Âne Rouge", cluster: "lieu", x: 968, y: 104, href: "salis.html#mateu", blurb: "Frère de Rodolphe, cabaretier, 28, avenue Trudaine. Le Temps du 23 mai 1896 cite ses « douloureux secrets » de famille." },
    { id: "hsalis", label: "Henri Salis", sub: "28, av. Trudaine", cluster: "lieu", x: 968, y: 206, href: "salis.html#loges", blurb: "Cabaretier, 28, avenue Trudaine, la même adresse que Gabriel. Union et Persévérance. (B. H. 1892.)" },
    { id: "sacres", label: "Sacrés-Cœurs", sub: "prix, 1893", cluster: "lieu", x: 8, y: 908, href: "salis.html#sacres", blurb: "Maison des Sacrés-Cœurs, à Châtellerault. Le palmarès de 1892-1893 met les noms du cercle sur la même ligne." },
    { id: "sara", label: "Sara Salis", sub: "27 octobre 1881", cluster: "famille", x: 200, y: 908, href: "salis.html#lhomme", blurb: "Née à Paris le 27 octobre 1881, un mois après le mariage de Rodolphe Salis et de Gabrielle Thiennet." },
    { id: "anneb", label: "Anne Beaupoil", sub: "prix, 1893", cluster: "lieu", x: 392, y: 908, href: "salis.html#sacres", blurb: "Primée en 1893 avec Sara Salis. Beaupoil est le nom des vendeurs de la Tour de Naintré." },
    { id: "cecile", label: "Cécile Renaud", sub: "fille, prix 1893", cluster: "famille", x: 584, y: 908, href: "salis.html#julia", blurb: "Cécile-Julia-Joséphine, fille de Julia Salis et d’Adolphe Renaud. Primée aux Sacrés-Cœurs de 1887 à 1893. Le 2 juin 1902 elle épouse Émile Daix ; Gabriel Salis est « son oncle »." },
    { id: "andreeb", label: "Andrée Bachelier", sub: "prix, 1893", cluster: "lieu", x: 776, y: 908, href: "salis.html#sacres", blurb: "Primée en 1893 avec Sara Salis. Les bouchers Bachelier-Rouet touchent la confiserie Salis." },
    { id: "mrobin", label: "Marguerite Robin", sub: "prix, 1893", cluster: "famille", x: 968, y: 908, href: "salis.html#sacres", blurb: "Primée en 1893 avec Sara Salis. Robin est le nom de la mère de Rodolphe Bachellier." },
    { id: "jduvau", label: "Juliette Duvau", sub: "prix, 1893", cluster: "lieu", x: 8, y: 988, href: "salis.html#sacres", blurb: "Primée en 1893. Duvau est la famille du maire de Châtellerault." },
    { id: "page", label: "Camille Pagé", sub: "maire de Naintré", cluster: "lieu", x: 200, y: 988, href: "salis.html#page", blurb: "Maire de Naintré de 1889 à 1917. Le 29 mai 1910, à Châtellerault, il parle de Salis et du Chat noir." },
    { id: "lscaussin", label: "Louis Salis-Caussin", sub: "père, n° 14", cluster: "lieu", x: 8, y: 1088, href: "salis.html#tour-1890", blurb: "Négociant, rue du Cheval-Blanc. Le 17 avril 1890 il porte la dernière enchère de la Tour, 20 600 F, et le lendemain il la déclare pour son fils. Il meurt au n° 14 le 4 novembre 1897." },
    { id: "jacques", label: "Jacques Salis", sub: "le fils", cluster: "famille", x: 200, y: 1088, href: "salis.html#lhomme", blurb: "Jacques Louis Jean Rodolphe. Le testament de 1895 l’appelle Jean. En 1898 il est mineur, avec Sara, dans la succession de leur grand-père." },
    { id: "julia", label: "Julia Salis", sub: "sœur, 1858", cluster: "famille", x: 392, y: 1088, href: "salis.html#julia", blurb: "Julia Irénée Salis, née à Châtellerault le 28 juin 1858, sœur de Rodolphe. Le 19 juillet 1880 elle épouse Adolphe Renaud. En 1898, héritière, elle est à La Sablière." },
    { id: "renaud", label: "Adolphe Renaud", sub: "capitaine", cluster: "famille", x: 584, y: 1088, href: "salis.html#julia", blurb: "Né à Versailles le 18 décembre 1848. En 1898, capitaine en retraite, chevalier de la Légion d’honneur, à La Sablière. En 1897 il conduit le deuil de Rodolphe." },
    { id: "theophile", label: "Théophile Bachellier", sub: "boucher, 1862", cluster: "lieu", x: 776, y: 1088, href: "salis.html#vente-1898", blurb: "Théophile Alphonse Bachellier, boucher à Châtellerault, marié le 26 juin 1853. Le 18 janvier 1862, Me Chasteau lui délègue 3 000 F sur le prix des maisons Salis." },
    { id: "sabliere", label: "La Sablière", sub: "Naintré, 1898", cluster: "lieu", x: 968, y: 1088, href: "salis.html#julia", blurb: "Domicile, en 1898, de Julia Salis et du capitaine Adolphe Renaud. En 1917, le capitaine Daix y est autorisé à résider." },
    { id: "clovis", label: "Clovis Renaud", sub: "maire, 1953", cluster: "famille", x: 968, y: 988, href: "salis.html#julia", blurb: "Clovis Louis François Renaud, né en 1887. L’Écho le cite en 1914 et en 1916 sous le nom Renaud-Salis. Maire de Naintré de mai 1953 à mars 1959." },
    { id: "daix", label: "Émile Daix", sub: "32e, 1902", cluster: "famille", x: 584, y: 988, href: "salis.html#julia", blurb: "Emmanuel Gustave Émile Daix, né à Rochefort le 27 mai 1874, sous-lieutenant au 32e à Châtellerault. Le 2 juin 1902 il épouse Cécile Renaud. Gabriel Salis est le témoin de la mariée." },
  ];

  var EDGES = [
    { a: "babin", b: "elisabeth", kind: "famille", label: "Père et fille", source: "Anne-Élisabeth Babin, née aux Ormes le 24 mai 1816, fille de Jean Babin et d’Anne Goujon. Index des naissances de la Vienne. [S]" },
    { a: "elisabeth", b: "roy", kind: "famille", label: "Mariage, 1837", source: "Mariage aux Ormes, le 14 août 1837, avec Charles-Adolphe Roy. Index de l’Entraide généalogique de la Vienne. [S]" },
    { a: "benjamin", b: "pauline", kind: "famille", label: "Mariage, 1836", source: "22 août 1836, aux Ormes. Pauline Adrienne Robin, fille de Joseph Robin, jardinier, et de Marguerite Bodin. [F]" },
    { a: "benjamin", b: "rodolphe", kind: "famille", label: "Père et fils", source: "Naissance aux Ormes le 14 mars 1847, déclaré le lendemain. Fils d’Alexandre-Benjamin Bachellier et de Pauline Robin. [F]" },
    { a: "pauline", b: "rodolphe", kind: "famille", label: "Mère et fils", source: "Rodolphe déclare la mort de Pauline Adrienne Robin, le 3 avril 1870. [F]" },
    { a: "pierre", b: "ml", kind: "famille", label: "Père et fille", source: "Acte de mariage 535, 26 septembre 1885 : fille de Pierre Pouyanne, serrurier, demeurant à Niort. [F]" },
    { a: "mainson", b: "ml", kind: "famille", label: "Mère et fille", source: "Même acte : fille de Jeanne Élisa Mainson, demeurant au Vésinet. En 1891 la mère est au 4, rue de la Paix. Acte 626. [F]" },
    { a: "rodolphe", b: "ml", kind: "famille", heart: true, label: "Époux, 1885", source: "Paris 2e, 26 septembre 1885, dix heures, acte 535, cote V4E 5464. Sans contrat. Rodolphe fait bâtir la villa pour elle. La carte postale imprime « Villa Marie-Louise ». [F]" },
    { a: "ml", b: "louis", kind: "famille", label: "Mère et fils", source: "Acte 1364, Paris 1er, V4E 2531, image 20. Né le 7 octobre 1876, 16, place du Marché-Saint-Honoré, père non dénommé. Marie-Louise le reconnaît le 24 mars 1877, à la mairie du 11e. [F]" },
    { a: "ml", b: "lagrange", kind: "famille", label: "Cousins", source: "Acte de décès 626, 30 juillet 1891 : Frédéric-Georges Lagrange, trente ans, 6, cour des Miracles, « cousin de la défunte ». [F]" },
    { a: "rodolphe", b: "lagrange", kind: "famille", label: "Cousin par alliance", source: "Acte 147, 27 février 1896 : Frédéric-Georges Lagrange, trente-six ans, arbitre expert, 16, boulevard Saint-Denis, « cousin par alliance », déclare le décès avec Victor Guérin, chef de comptabilité. [F]" },
    { a: "benjamin", b: "lagrange", kind: "famille", label: "Oncle et neveu", source: "Alexandre-Benjamin meurt aux Ormes le 3 février 1898. Frédéric-Georges Lagrange, son neveu, arbitre expert, déclare le décès. [F]" },
    { a: "lagrange", b: "milord", kind: "famille", label: "Époux, 1888", source: "Mariage à Châtellerault, le 9 janvier 1888. Juliette Aline Léa Milord. Arbres Geneanet thauront et famillesdupoitou. [S]" },
    { a: "elisabeth", b: "rodolphe", kind: "chaine", label: "La maison, 1885-86", source: "Case 298 de la matrice 4 P 2785 : Anne-Élisabeth, puis Rodolphe Bachellier, 1885-86, sur le n° A 286. [F]" },
    { a: "rodolphe", b: "louis", kind: "chaine", label: "La villa, 1900", source: "En 1900 la case 383 reçoit le n° A 286, tiré de la case 298 : maison neuve, porte cochère, vingt ouvertures, 375 F. Louis Pouyanne en est le titulaire. [F]" },
    { a: "louis", b: "lagrange", kind: "chaine", label: "12 000 F, 1903", source: "Minute du 29 mars 1903, Me Couty. Transcription du 9 avril 1903, volume 1153, n° 61, 12 000 F. Case 226, Pouyanne Louis, et case 500, Lagrange Frédéric-Georges : les deux répertoires concordent. [F] Le registre 4 Q 1656 se lit en salle. [ÀV] La case de Louis n’a pas de ligne en 1900 : les successions ne se transcrivaient pas. [S]" },
    { a: "lagrange", b: "baillet", kind: "chaine", label: "Vente, 1920", source: "17 juin 1920, 35 000 F, Me Couty. Juliette Milord, veuve, et leur fille Eugénie Yvonne vendent à Baillet. Volume 1468, n° 66. [F]" },
    { a: "baillet", b: "schwab", kind: "chaine", label: "Vente, 1923", source: "17 avril 1923. La veuve Baillet, née Bertin, vend à Charles Schwab « avec d’autres immeubles ». Me Chillocq, Parthenay. Volume 1574, n° 16. [F]" },
    { a: "schwab", b: "ruault", kind: "chaine", label: "Mars 1924", source: "10 et 11 mars 1924, Me Pichon. La maison, 40 000 F, et le surplus, 5 000 F. Transcription volume 1605, n° 5. [F]" },
    { a: "ruault", b: "cherigny", kind: "chaine", label: "Février 1928", source: "23 février 1928, 100 000 F, Me Caillault. Volume 1710, n° 56. [F]" },
    { a: "cherigny", b: "leniaud", kind: "chaine", label: "Avril 1941", source: "16 avril 1941. Me Planchon, notaire à Châtellerault, substituant Me Percevault, alors mobilisé. Volume 1993, n° 21. [F]" },
    { a: "leniaud", b: "audy", kind: "chaine", label: "Juillet 1951", source: "29 juillet 1951, un million de francs, Me René Percevault, aux Ormes. [F]" },
    { a: "audy", b: "raymond", kind: "chaine", label: "Le fils", source: "Raymond Jean Audy, né à Tours le 23 mai 1932. Nue-propriété en 1977, pleine propriété en 1991, à la mort d’Yvette. Fiches de publicité foncière. [F]" },
    { a: "raymond", b: "fabrice", kind: "chaine", label: "La famille", source: "Fabrice Audy, leur fils, à l’office de tourisme le 8 septembre 2020 : la maison est dans la famille depuis soixante-dix ans. [S]" },
    { a: "fabrice", b: "vente", kind: "chaine", label: "17 mars 2026", source: "Demande de valeurs foncières : 345 000 €, sept parcelles, AB 73, 87, 88, 89, 90, 236 et 237, au 13, rue Pierre-d’Argenson. [F]" },
    { a: "rodolphe", b: "ormes", kind: "lieu", label: "Naissance", source: "Né aux Ormes le 14 mars 1847. Acte de naissance, et l’acte de mariage de 1885 qui le redit. [F]" },
    { a: "rodolphe", b: "mineur", kind: "lieu", label: "Mineur à 14 ans", source: "Écho de Châtellerault, 24 juin 1893 : « Bachellier Rodolphe, du 10 mars 1861, âgé à cette époque de 14 ans, né aux Ormes, le 14 mars 1847, mineur à Châtellerault. » [F]" },
    { a: "rodolphe", b: "territoriale", kind: "lieu", label: "L’officier", source: "Annuaire de l’Armée française, 1882 : sous-lieutenant au 69e régiment territorial depuis le 21 août 1877. Le XIXe siècle, 23 avril 1878 : révoqué parmi les officiers républicains de Châtellerault. [F]" },
    { a: "boucher", b: "confiserie", kind: "lieu", label: "Boutiques voisines", source: "Écho de Châtellerault, 23 octobre 1886 : M. Bachelier-Rouet transfère sa boucherie rue du Cheval-Blanc, entre la charcuterie de M. Frappier et la confiserie de M. Salis. [F]" },
    { a: "rsalis", b: "confiserie", kind: "lieu", label: "La maison du père", source: "Louis Salis-Caussin, confiseur et limonadier, rue du Cheval-Blanc, n° 14. Il y meurt le 4 novembre 1897. Transcription du 29 juin 1898, vol. 1055 n° 15. L’Écho du 13 novembre 1897 annonce sa mort. [F]" },
    { a: "rodolphe", b: "rsalis", kind: "lieu", label: "Le lien que tout suggère", source: "Deux Rodolphe, nés à quatre ans d’écart, grandis à Châtellerault, puis à Paris dans les années 1880. Les devises de la villa parlent la langue du Chat Noir. [S]" },
    { a: "milord", b: "mineur", kind: "lieu", label: "Mariés là", source: "Frédéric-Georges Lagrange épouse Juliette Aline Léa Milord à Châtellerault, le 9 janvier 1888. [S]" },
    { a: "lagrange", b: "ormes", kind: "lieu", label: "Mort aux Ormes", source: "Frédéric-Georges Lagrange meurt aux Ormes le 10 septembre 1919. Acte de notoriété, Me Couty, le 24 septembre. [F]" },
    { a: "cherigny", b: "ormes", kind: "lieu", label: "Né aux Ormes", source: "Arbre Geneanet de luly1 : Octave Ambroise Cherigny, né en 1876 aux Ormes, marié en 1903 à Dalila Boucq, d’Antogny-le-Tillac. [S]" },
    { a: "rodolphe", b: "etienne", kind: "paris", label: "Le négociant", source: "Acte 535 : Rodolphe Bachellier, négociant, demeurant 33, rue Étienne-Marcel. [F]" },
    { a: "ml", b: "qsept", kind: "paris", label: "La fiancée", source: "Acte 535 : Marie-Louise Pouyanne, négociante, 17, rue du Quatre-Septembre. [F]" },
    { a: "ml", b: "paix", kind: "paris", label: "La modiste", source: "Didot-Bottin 1888 : « Pouyanne (Mme), modes », rue de la Paix, n° 4. Worth est au n° 7. Evening Star, Washington, 30 septembre 1890 : ses chapeaux parmi ceux des « prominent French makers », à côté de Caroline Reboux. [F]" },
    { a: "rodolphe", b: "paix", kind: "paris", label: "La même adresse", source: "Elle meurt au 4, rue de la Paix le 29 juillet 1891, acte 626. Il y meurt le 26 février 1896, à cinq heures du soir, acte 147. [F]" },
    { a: "lagrange", b: "stdenis", kind: "paris", label: "Liquidateur", source: "Annuaire général des sociétés françaises par actions, 1897-1898 : « Liquidateur. — M. Lagrange, 16, boulevard Saint-Denis ». [F]" },
    { a: "louis", b: "stdenis", kind: "paris", label: "Le clerc", source: "En 1903, Louis est clerc de liquidateur. La case 383 le dit boulevard Saint-Denis, 16, l’adresse de Lagrange, avant le 10, boulevard Bonne-Nouvelle. [S]" },
    { a: "lagrange", b: "therese", kind: "paris", label: "Arbitre expert", source: "Acte de 1951 : Frédéric-Georges Lagrange, arbitre expert, Paris, 9, rue Thérèse. [F]" },
    { a: "ml", b: "rabelais", kind: "art", label: "Les devises", source: "Vitraux de la salle à manger : « Tenez-vous joyeulx » et « Beuvez du meilleur », tirés de Rabelais, Pantagruéline Prognostication, chapitres de l’été et de l’hiver. [F]" },
    { a: "ml", b: "voltaire", kind: "art", label: "L’Amour", source: "Plafond : « Qui que tu sois, voici ton maître. Il l’est, le fut, ou le doit être. » Voltaire, Inscription pour une statue de l’Amour. [F]" },
    { a: "rodolphe", b: "mono", kind: "art", label: "Le B", source: "Monogramme carrelé de la façade : un grand B. La maison est celle des Bachellier. [F]" },
    { a: "rabelais", b: "rsalis", kind: "art", label: "Le même goût", source: "Le vieux français des devises est celui que Montmartre remet à la mode au Chat Noir, dans les années où la villa se bâtit. [S]" },
    { a: "voltaire", b: "ormes", kind: "art", label: "Le château", source: "Fabrice Audy, office de tourisme du Grand Châtellerault, 8 septembre 2020 : clin d’œil au château des Ormes où séjourna Voltaire. Le quatrain du plafond répond au pays. [S]" },
    { a: "raymond", b: "tang", kind: "cercle", label: "Les langues orientales", source: "T’ang Haywen Archives : Raymond Audy, publiciste, l’un des amis les plus proches de T’ang. Rencontre à Paris, en 1951 ou 1952, à l’École des langues orientales. [S]" },
    { a: "tang", b: "pigeon", kind: "art", label: "Le tableau", source: "T’ang peint dans le pigeonnier une femme brune, assise à une table, un livre ouvert, des fruits et des fleurs. Le tableau orne la salle à manger plus de quarante ans. L’acte de 1951 décrit déjà le pigeonnier. [S] [F]" },
    { a: "caroline", b: "pigeon", kind: "art", label: "Son arrivée", source: "Les archives T’ang voient dans ce tableau l’arrivée de Caroline Waldé, l’actrice que Raymond épouse. [S]" },
    { a: "caroline", b: "scene", kind: "art", label: "Les rôles", source: "BnF, programmes : Les Petits Bourgeois, Gorki, Théâtre de l’Œuvre, 7 octobre 1959. Les Radis creux, Jean Meckert, Poche-Montparnasse, 21 mars 1960. [F]" },
    { a: "raymond", b: "caroline", kind: "cercle", label: "Le mariage", source: "Il la rencontre au théâtre. La fiche de publicité foncière nomme Caroline Waldé, épouse, séparation de biens. [F]" },
    { a: "fabrice", b: "caroline", kind: "cercle", label: "Villa Caroline", source: "Office de tourisme du Grand Châtellerault, H. Dallez, 8 septembre 2020 : « C’est en hommage à sa maman que M. Audy l’a baptisée Villa Caroline. » [S]" },
    { a: "fabrice", b: "ml", kind: "cercle", label: "Villa Marie-Louise", source: "Le même récit : à l’origine, la maison s’appelait Villa Marie-Louise. C’est elle, la modiste morte en 1891. [S]" },
    { a: "leniaud", b: "jm", kind: "cercle", label: "Trois générations", source: "Louis est le père de Jacques Louis Leniaud, médecin de la marine (1925-2013), et le grand-père de Jean-Michel Leniaud, directeur de l’École des chartes (2011-2016). [S]" },
    { a: "audy", b: "raymond", kind: "cercle", label: "Parents et fils", source: "Armand Audy, né à Puyguilhem le 5 août 1901, et Yvette Hélène Janny Lepage, née à Blois le 23 août 1907, mariés à Malakoff le 7 juin 1930. Raymond est leur fils. [F]" },
    { a: "tang", b: "caroline", kind: "cercle", label: "Jusqu’en 1991", source: "Philippe Koutouzis nomme « Raymond, Caroline, Janine Waldé (la sœur de Caroline) et Fabrice Audy ». La famille le soigne jusqu’au 9 septembre 1991. [S]" },
    { a: "ml", b: "roulleau", kind: "art", label: "L’ami, 1891", source: "Acte 626, 30 juillet 1891 : Jules Roulleau, 35 ans, statuaire, chevalier de la Légion d’honneur, 1, rue Rennequin, ami, déclare la mort de Marie-Louise avec Frédéric-Georges Lagrange. [F]" },
    { a: "rodolphe", b: "roulleau", kind: "art", label: "Le couple", source: "Le même acte dit Marie-Louise mariée à Rodolphe Bachellier, négociant, 44 ans. L’ami du couple est le sculpteur. [F]" },
    { a: "lagrange", b: "roulleau", kind: "art", label: "Les deux déclarants", source: "Lagrange, cousin de la défunte, et Roulleau, ami, signent ensemble l’acte 626. [F]" },
    { a: "roulleau", b: "deglane", kind: "art", label: "Le tandem", source: "Nolay, 1882, Carnot (IA00061365) ; Melle, 1889, Bujault (IA00076268) ; Chinon, 1893, Jeanne d’Arc (PA37000049). Statue de Roulleau, architecture de Deglane. [F]" },
    { a: "deglane", b: "rodolphe", kind: "art", label: "La villa, 1890", source: "AGORHA : « des constructions particulières dont une villa aux Ormes (Vienne) en 1890 ». Flohic, 2002 : la Villa Caroline, pour Rodolphe Bachellier. Le passage par Roulleau est l’hypothèse forte. [S] [H]" },
    { a: "deglane", b: "mono", kind: "art", label: "La façade", source: "Pierre et brique, le grand B, les vitraux. On peut se demander si Roulleau a donné un médaillon ou le monogramme. À voir sur place, et dans le dossier d’Orsay. [H]" },
    { a: "pierre", b: "mainson", kind: "famille", label: "Époux, 1848", source: "Pierre Pouyanne, serrurier, et Jeanne Élisa Mainson, couturière, mariés à Niort le 14 novembre 1848. Parents de Marie-Louise. [S]" },
    { a: "benjamin", b: "louis", kind: "chaine", label: "La maison du grand-père", source: "En 1900 la case 383 réunit la villa, venue de Rodolphe, et la petite maison du n° 285, venue de la case 21 de Benjamin, mort aux Ormes le 3 février 1898. [F]" },
    { a: "ml", b: "deglane", kind: "art", label: "Pour elle, 1891", source: "Flohic, 2002 : la villa, œuvre de Deglane, devait accueillir Marie-Louise. La carte postale imprime encore « Villa Marie-Louise ». [S] [F]" },
    { a: "rsalis", b: "beaupoil", kind: "lieu", label: "Les Viornes, 1890", source: "7 novembre 1890, minute 4 E 46/417 : Fernand Beaupoil et Marie-Alexandrine-Laure Pingault vendent à « Rodolphe Maximin Constant Salis, directeur du Chat noir » la vigne des Viornes, commune de Naintré, 3 300 F payés comptant. Salis signe. Julie Contreau, grand-mère de Salis, est fille de Marie Louise Beaupoil. [F] [S] [H]" },
    { a: "pauline", b: "lea", kind: "famille", label: "Les Robin", source: "Pauline Robin, mère de Rodolphe, meurt aux Ormes le 3 avril 1870. Léa Robin, née en 1835, est la mère de Juliette Milord. Le cousin que les actes nomment déjà a ce nom. [F] [S] [H]" },
    { a: "lea", b: "milord", kind: "famille", label: "Mère et fille", source: "Juliette Aline Léa Milord, née le 29 décembre 1864 à Angles-sur-l’Anglin, fille d’Alexandre Milord et de Léa Robin. Geneanet, thauront. [S]" },
    { a: "louis", b: "cuverville", kind: "famille", label: "Époux, 1903", source: "Marge de l’acte 1364 : mariage à Vincennes le 1er mai 1903 avec Louise Alice Cuverville. [F]" },
    { a: "rsalis", b: "eet", kind: "paris", label: "Pl. 1887", source: "Le Tout-Paris maçonnique, 25 mars 1896, f. 265 : « SALIS (Rodolphe), limonadier, 12, rue de Laval. École, Équité, Travailleurs. (Pl. 1887.) » Gallica bpt6k1528107n. [F]" },
    { a: "gsalis", b: "union", kind: "paris", label: "B. H. 1891", source: "Même page : « SALIS jeune (Gabriel), cabaretier, 28, avenue Trudaine. Union et Persévérance. (B. H. 1891.) » [F]" },
    { a: "hsalis", b: "union", kind: "paris", label: "B. H. 1892", source: "Même page : « SALIS (Henri), cabaretier, 28, avenue Trudaine. Union et Persévérance. (B. H. 1892.) » [F]" },
    { a: "roulleau", b: "disciples", kind: "paris", label: "Pl. 1887", source: "Le Tout-Paris maçonnique, f. 260 : « ROULLEAU (Jules-Pierre), sculpteur, 1, rue Rennequin. Disciples du Progrès. (Pl. 1887.) » [F]" },
    { a: "rsalis", b: "gsalis", kind: "famille", label: "Les frères", source: "Testament du 17 juillet 1895 : « Gabriel Salis mon frère cafetier à l’Âne rouge ». Le Temps, 23 mai 1896 : des « douloureux secrets » de famille. [F]" },
    { a: "gsalis", b: "hsalis", kind: "lieu", label: "Même adresse", source: "Les deux lignes du Tout-Paris maçonnique donnent 28, avenue Trudaine, l’Âne Rouge. [F]" },
    { a: "avenir", b: "mineur", kind: "lieu", label: "La loge", source: "La loge du Grand Orient à Châtellerault s’appelle L’Avenir. Taxil, La France maçonnique, 1888. [S]" },
    { a: "sacres", b: "sara", kind: "lieu", label: "Prix, 1893", source: "Écho de Châtellerault, 5 août 1893, p. 2 : palmarès des Sacrés-Cœurs. Sara Salis est sur la ligne. [F]" },
    { a: "sacres", b: "anneb", kind: "lieu", label: "Même ligne", source: "Même palmarès : Anne Beaupoil. [F]" },
    { a: "sacres", b: "cecile", kind: "lieu", label: "Même ligne", source: "Même palmarès : Cécile Renaud. [F]" },
    { a: "sacres", b: "andreeb", kind: "lieu", label: "Même ligne", source: "Même palmarès : Andrée Bachelier. [F]" },
    { a: "sacres", b: "mrobin", kind: "lieu", label: "Même ligne", source: "Même palmarès : Marguerite Robin. [F]" },
    { a: "sacres", b: "jduvau", kind: "lieu", label: "Même ligne", source: "Même palmarès : Juliette Duvau. [F]" },
    { a: "rsalis", b: "sara", kind: "famille", label: "Père et fille", source: "Sara naît à Paris le 27 octobre 1881. Le mariage Salis–Thiennet est du 27 septembre 1881. Table des hypothèques de Châtellerault, et l’inventaire de 1897. [F]" },
    { a: "beaupoil", b: "anneb", kind: "lieu", label: "Le nom", source: "Anne Beaupoil est primée avec Sara. Les Beaupoil vendent la Tour en 1890. Le prénom porte ce nom. [H]" },
    { a: "boucher", b: "andreeb", kind: "lieu", label: "Le nom", source: "Andrée Bachelier est primée avec Sara. Les bouchers Bachelier-Rouet sont les voisins de la confiserie. Le prénom porte ce nom. [H]" },
    { a: "pauline", b: "mrobin", kind: "famille", label: "Le nom Robin", source: "Marguerite Robin est primée avec Sara. Pauline Robin est la mère de Rodolphe Bachellier. Le prénom porte ce nom. [H]" },
    { a: "rsalis", b: "cecile", kind: "famille", label: "L’oncle", source: "Cécile-Julia-Joséphine Renaud est la fille de Julia, sœur de Rodolphe. Le 2 juin 1902, l’Écho nomme « M. Gabriel Salis, son oncle » au mariage avec Émile Daix. [H] [F]" },
    { a: "rsalis", b: "page", kind: "lieu", label: "Le maire, 1910", source: "Camille Pagé, maire de Naintré de 1889 à 1917, donne le 29 mai 1910 une conférence, Salis et le Chat noir, imprimée chez Rivière en 1912. Le texte n’est pas lu. [S] [ÀV]" },
    { a: "lscaussin", b: "rsalis", kind: "famille", label: "Le command, 1890", source: "17 avril 1890, dernière enchère de Louis Salis-Caussin, négociant, rue du Cheval-Blanc, 20 600 F, mise à prix 15 000 F. Le 18 avril, à dix heures, il déclare avoir acquis pour Rodolphe Maximin Constant Salis, directeur du Chat noir, 12, rue Victor-Massé. Transcription n° 44, 25 avril, volume 895. [F]" },
    { a: "lscaussin", b: "jacques", kind: "famille", label: "L’aïeul", source: "Transcription du 29 juin 1898, vol. 1055 n° 15 : Jacques Louis Jean Rodolphe Salis, mineur, pour le tiers de son père Rodolphe, dans la succession de Louis Salis-Caussin. Le testament de 1895 l’appelle Jean. [F]" },
    { a: "rsalis", b: "jacques", kind: "famille", label: "Père et fils", source: "Le testament du 17 juillet 1895 nomme « mes deux enfants Jean et Sara Salis ». L’acte de 1898 le nomme Jacques Louis Jean Rodolphe. [F]" },
    { a: "lscaussin", b: "julia", kind: "famille", label: "Père et fille", source: "Transcription du 29 juin 1898 : Julia Irène Salis, fille de Louis Salis-Caussin, héritière pour un tiers avec Gabriel. [F]" },
    { a: "julia", b: "renaud", kind: "famille", label: "Époux, 1880", source: "Mariage à Châtellerault le 19 juillet 1880. En 1898 l’acte la dit épouse du capitaine Adolphe Renaud, chevalier de la Légion d’honneur. [S] [F]" },
    { a: "renaud", b: "cecile", kind: "famille", label: "Père et fille", source: "Cécile Renaud, primée de 1887 à 1893. Le 6 juin 1902 l’Écho publie son mariage avec Émile Daix et le témoin « M. Gabriel Salis, son oncle ». Fille de Julia et d’Adolphe. [F] [H]" },
    { a: "julia", b: "cecile", kind: "famille", label: "Mère et fille", source: "Les prénoms Cécile-Julia-Joséphine, et l’oncle Gabriel Salis au mariage du 2 juin 1902, désignent la fille de Julia Irénée Salis. [H] L’Écho, 6 juin 1902. [F]" },
    { a: "gsalis", b: "cecile", kind: "famille", label: "Son oncle, 1902", source: "Écho de Châtellerault, 6 juin 1902 : mariage de Cécile-Julia-Joséphine Renaud avec Émile Daix. Témoin : « M. Gabriel Salis, son oncle ». [F]" },
    { a: "cecile", b: "daix", kind: "famille", label: "Époux, 1902", source: "Écho de Châtellerault, 6 juin 1902 : mariage le 2 juin, à Saint-Jean-Baptiste, de Cécile-Julia-Joséphine Renaud avec Emmanuel-Gustave-Émile Daix, sous-lieutenant au 32e de ligne à Châtellerault. Témoin : « M. Gabriel Salis, son oncle ». [F]" },
    { a: "julia", b: "clovis", kind: "famille", label: "Mère et fils", source: "Clovis Louis François Renaud, fils de Julia Salis et d’Adolphe Renaud. Geneanet, gebane86. Il porte le nom Renaud-Salis. [S]" },
    { a: "renaud", b: "clovis", kind: "famille", label: "Père et fils", source: "Clovis, maire de Naintré de 1953 à 1959. [S]" },
    { a: "renaud", b: "sabliere", kind: "lieu", label: "La Sablière", source: "Transcription du 29 juin 1898, vol. 1055 n° 15 : Julia Irène Salis et le capitaine Adolphe Renaud demeurent à La Sablière, commune de Naintré. [F]" },
    { a: "julia", b: "sabliere", kind: "lieu", label: "Le domicile", source: "Même acte : le ménage est à La Sablière, commune de Naintré. [F]" },
    { a: "lscaussin", b: "gsalis", kind: "famille", label: "Père et fils", source: "Gabriel, cabaretier, est héritier de Louis Salis-Caussin dans la licitation du 29 juin 1898, vol. 1055 n° 15. [F]" },
    { a: "theophile", b: "confiserie", kind: "lieu", label: "3 000 F, 1862", dash: true, source: "Acte de Me Paul Émile Chasteau, 18 janvier 1862, rappelé dans la transcription du 29 juin 1898 : délégation de 3 000 F sur le prix des maisons Salis, au profit de Théophile Alphonse Bachellier, boucher à Châtellerault. Marié à Châtellerault le 26 juin 1853 avec Marie Appoline Aubonneau. [F] [S] Le chemin jusqu’à Benjamin reste à lire. [ÀV] La boucherie Bachelier-Rouet touche les boutiques Salis. [F]" },
  ];

  var byId = {};
  NODES.forEach(function (n) { byId[n.id] = n; });

  var root = document.getElementById("rel-tree");
  if (!root) return;
  var zoomEl = document.getElementById("rel-zoom");
  var svg = document.getElementById("rel-svg");
  var nodesEl = document.getElementById("rel-nodes");
  var detail = document.getElementById("rel-detail");
  var stage = document.getElementById("rel-stage");
  var kicker = detail.querySelector(".rel-kicker");
  var title = detail.querySelector("h3");
  var blurb = detail.querySelector(".rel-blurb");
  var ties = detail.querySelector(".rel-ties");
  var fiche = detail.querySelector(".rel-fiche");

  var scale = 1;
  var pinned = null;
  var current = null;
  var filter = null;
  var currentEdge = null;

  function incident(id) {
    return EDGES.filter(function (e) { return e.a === id || e.b === id; });
  }

  function other(e, id) {
    return e.a === id ? e.b : e.a;
  }

  function center(n) {
    return { x: n.x + NW / 2, y: n.y + NH / 2 };
  }

  function pairKey(a, b) {
    return a < b ? a + "|" + b : b + "|" + a;
  }
  var pairSlot = {};
  EDGES.forEach(function (e) {
    var key = pairKey(e.a, e.b);
    e.slot = pairSlot[key] || 0;
    pairSlot[key] = e.slot + 1;
  });

  function port(n, toward) {
    var c = center(n);
    var dx = toward.x - c.x;
    var dy = toward.y - c.y;
    if (!dx && !dy) return c;
    var sx = dx === 0 ? Infinity : (NW / 2) / Math.abs(dx);
    var sy = dy === 0 ? Infinity : (NH / 2) / Math.abs(dy);
    var s = Math.min(sx, sy);
    return { x: c.x + dx * s, y: c.y + dy * s };
  }

  function curve(a, b, slot, heart) {
    var ca = center(byId[a]);
    var cb = center(byId[b]);
    var A = port(byId[a], cb);
    var B = port(byId[b], ca);
    var mx = (A.x + B.x) / 2;
    var my = (A.y + B.y) / 2;
    var dx = B.x - A.x;
    var dy = B.y - A.y;
    var len = Math.hypot(dx, dy) || 1;
    var sign = slot % 2 === 0 ? 1 : -1;
    var bow = heart ? -34 : (Math.min(32, len * 0.12) + (slot ? 18 : 0)) * sign;
    var qx = mx - (dy / len) * bow;
    var qy = my + (dx / len) * bow;
    return {
      d: "M " + A.x + " " + A.y + " Q " + qx + " " + qy + " " + B.x + " " + B.y,
      lx: (byId[a].x + NW / 2 + byId[b].x + NW / 2) / 2,
      ly: Math.min(byId[a].y, byId[b].y) - 6,
    };
  }

  NODES.forEach(function (n) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "rel-node c-" + n.cluster;
    btn.id = "rel-" + n.id;
    btn.style.left = n.x + "px";
    btn.style.top = n.y + "px";
    btn.dataset.id = n.id;
    var strong = document.createElement("strong");
    strong.textContent = n.label;
    var span = document.createElement("span");
    span.textContent = n.sub;
    btn.appendChild(strong);
    btn.appendChild(span);
    btn.addEventListener("mouseenter", function () { if (!pinned) show(n.id, null); });
    btn.addEventListener("focus", function () { if (!pinned) show(n.id, null); });
    btn.addEventListener("click", function () {
      pinned = pinned === n.id ? null : n.id;
      show(n.id, null);
      placeDetail();
    });
    nodesEl.appendChild(btn);
    n.el = btn;
  });

  EDGES.forEach(function (e, i) {
    var geo = curve(e.a, e.b, e.slot || 0, !!e.heart);
    var hit = document.createElementNS("http://www.w3.org/2000/svg", "path");
    hit.setAttribute("d", geo.d);
    hit.setAttribute("class", "rel-edge-hit");
    hit.dataset.i = String(i);
    var vis = document.createElementNS("http://www.w3.org/2000/svg", "path");
    vis.setAttribute("d", geo.d);
    vis.setAttribute("class", "rel-edge k-" + e.kind + (e.heart ? " is-heart" : "") + (e.dash ? " is-dashed" : ""));
    var titleEl = document.createElementNS("http://www.w3.org/2000/svg", "title");
    titleEl.textContent = e.label + ". " + e.source;
    vis.appendChild(titleEl);
    svg.appendChild(vis);
    svg.appendChild(hit);
    if (e.heart) {
      var label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("class", "rel-edge-label");
      label.setAttribute("x", String(geo.lx));
      label.setAttribute("y", String(geo.ly));
      label.setAttribute("text-anchor", "middle");
      label.textContent = "Époux, 1885 · Villa Marie-Louise";
      svg.appendChild(label);
      e.labelEl = label;
      svg.appendChild(vis);
    }
    e.vis = vis;
    e.hit = hit;
    hit.addEventListener("click", function (ev) {
      ev.stopPropagation();
      pinned = e.a;
      show(e.a, i);
    });
    hit.addEventListener("mouseenter", function () {
      if (!pinned) show(e.a, i);
    });
  });

  function allowed(kind) {
    if (!filter) return true;
    return kind === filter;
  }

  function inFilter(id) {
    if (!filter) return true;
    var n = byId[id];
    if (n.cluster === filter) return true;
    return EDGES.some(function (e) {
      return e.kind === filter && (e.a === id || e.b === id);
    });
  }

  function paint() {
    var hotNodes = {};
    if (current) {
      hotNodes[current] = true;
      incident(current).forEach(function (e) {
        if (allowed(e.kind)) hotNodes[other(e, current)] = true;
      });
    }
    NODES.forEach(function (n) {
      var hot = !!(current && hotNodes[n.id]);
      var out = !!filter && !inFilter(n.id) && !hot;
      n.el.classList.toggle("is-hot", hot);
      n.el.classList.toggle("is-out", out);
      n.el.classList.toggle("is-dim", (!!current && !hot) || out);
      n.el.classList.toggle("is-pin", pinned === n.id);
      n.el.setAttribute("aria-pressed", pinned === n.id ? "true" : "false");
    });
    EDGES.forEach(function (e, i) {
      var touch = current && (e.a === current || e.b === current) && allowed(e.kind);
      var inFilter = !filter || e.kind === filter;
      var dim = filter ? !inFilter && !touch : (!!current && !touch);
      e.vis.classList.toggle("is-hot", !!touch || (currentEdge === i));
      e.vis.classList.toggle("is-dim", dim);
      if (e.labelEl) e.labelEl.classList.toggle("is-dim", dim);
    });
  }

  function show(id, edgeIndex) {
    var n = byId[id];
    if (!n) return;
    current = id;
    currentEdge = edgeIndex;
    kicker.textContent = CLUSTER[n.cluster] || "Lien";
    title.textContent = n.label;
    blurb.textContent = n.blurb;
    ties.replaceChildren();
    incident(id).forEach(function (e) {
      var i = EDGES.indexOf(e);
      var li = document.createElement("li");
      if (edgeIndex === i) li.className = "is-current";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = e.label + " — " + byId[other(e, id)].label;
      btn.addEventListener("click", function () {
        pinned = other(e, id);
        show(other(e, id), null);
        placeDetail();
      });
      var p = document.createElement("p");
      p.textContent = e.source;
      li.appendChild(btn);
      li.appendChild(p);
      ties.appendChild(li);
    });
    if (n.href) {
      fiche.hidden = false;
      fiche.href = n.href;
      fiche.textContent = n.href.charAt(0) === "#" ? "Ouvrir la fiche" : "Ouvrir la page";
    } else {
      fiche.hidden = true;
    }
    paint();
    var marked = ties.querySelector(".is-current");
    if (marked) marked.scrollIntoView({ block: "nearest" });
  }

  function clearDetail() {
    current = null;
    currentEdge = null;
    kicker.textContent = "Les liens";
    title.textContent = "Choisissez un nom";
    blurb.textContent = "Touchez ou survolez un nom. Un second toucher, ou Échap, retire l’épingle.";
    ties.replaceChildren();
    fiche.hidden = true;
    paint();
  }

  document.querySelectorAll("[data-rel-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-rel-filter");
      filter = key === "tout" ? null : key;
      document.querySelectorAll("[data-rel-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", (b === btn) ? "true" : "false");
      });
      var url = new URL(location.href);
      if (filter) url.searchParams.set("fil", filter);
      else url.searchParams.delete("fil");
      history.replaceState(null, "", url);
      pinned = null;
      clearDetail();
      placeDetail();
      paint();
    });
  });

  function applyScale() {
    var parent = zoomEl.parentElement;
    if (!parent) return;
    zoomEl.style.transform = "scale(" + scale + ")";
    parent.style.width = (W * scale) + "px";
    parent.style.height = (H * scale) + "px";
  }
  function fitScale() {
    var avail = stage.clientWidth - 2;
    if (avail > 80 && avail < W) {
      scale = Math.round((avail / W) * 100) / 100;
    } else {
      scale = 1;
    }
  }
  function placeDetail() {
    if (!root.classList.contains("is-linear") || !toolbar) return;
    if (pinned && byId[pinned] && byId[pinned].el.isConnected) {
      byId[pinned].el.after(detail);
      detail.scrollIntoView({ block: "nearest" });
    } else {
      toolbar.after(detail);
    }
  }
  var sizer = document.createElement("div");
  sizer.className = "rel-sizer";
  zoomEl.parentNode.insertBefore(sizer, zoomEl);
  sizer.appendChild(zoomEl);
  sizer.style.position = "relative";
  fitScale();
  applyScale();

  var stageWrap = stage.parentElement;
  var toolbar = stageWrap.querySelector(".rel-toolbar");
  var list = null;
  var groups = {};
  var linear = false;
  var phoneQ = window.matchMedia("(max-width: 800px)");

  function ensureList() {
    if (list) return;
    list = document.createElement("div");
    list.className = "rel-list";
    [
      ["lieu", "Châtellerault"],
      ["paris", "Paris"],
      ["art", "Le décor"],
      ["famille", "La famille"],
      ["cercle", "La chaîne et le cercle"]
    ].forEach(function (pair) {
      var sec = document.createElement("section");
      sec.className = "rel-group";
      var h = document.createElement("h4");
      h.textContent = pair[1];
      var box = document.createElement("div");
      box.className = "rel-group-nodes";
      sec.appendChild(h);
      sec.appendChild(box);
      groups[pair[0]] = box;
      list.appendChild(sec);
    });
    toolbar.after(list);
  }

  function applyLayout() {
    var want = phoneQ.matches;
    if (want === linear && list) return;
    linear = want;
    root.classList.toggle("is-linear", linear);
    if (linear) {
      ensureList();
      toolbar.after(detail);
      detail.after(list);
      NODES.forEach(function (n) {
        n.el.style.left = "";
        n.el.style.top = "";
        if (groups[n.cluster]) groups[n.cluster].appendChild(n.el);
      });
    } else if (list) {
      stageWrap.after(detail);
      NODES.forEach(function (n) {
        n.el.style.left = n.x + "px";
        n.el.style.top = n.y + "px";
        nodesEl.appendChild(n.el);
      });
    }
  }
  applyLayout();
  phoneQ.addEventListener("change", applyLayout);

  document.querySelectorAll("[data-rel-zoom]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var z = btn.getAttribute("data-rel-zoom");
      if (z === "in") scale = Math.min(1.8, Math.round((scale + 0.15) * 100) / 100);
      else if (z === "out") scale = Math.max(0.32, Math.round((scale - 0.15) * 100) / 100);
      else scale = 1;
      applyScale();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      pinned = null;
      clearDetail();
      placeDetail();
    }
  });
  stage.addEventListener("keydown", function (e) {
    if (e.key === "+" || e.key === "=") { scale = Math.min(1.8, scale + 0.15); applyScale(); }
    if (e.key === "-" || e.key === "_") { scale = Math.max(0.32, scale - 0.15); applyScale(); }
  });

  var params = new URLSearchParams(location.search);
  var initial = params.get("fil");
  if (initial && document.querySelector('[data-rel-filter="' + initial + '"]')) {
    document.querySelector('[data-rel-filter="' + initial + '"]').click();
  } else {
    clearDetail();
  }
})();
