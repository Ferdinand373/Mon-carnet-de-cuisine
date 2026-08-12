# Mon Carnet V2.4.9 — rapport de finalisation

## État de la livraison

Le candidat V2.4.9 est finalisé localement. Le dépôt GitHub n'a pas été modifié : `main` reste sur le commit `a19eca2c33152201f489228b45a5f49d2a9e719c` et la branche `codex/finalisation-mon-carnet-v249` n'a pas pu être créée, car la connexion GitHub de Codex n'a actuellement aucune installation autorisée sur ce dépôt avec le droit `Contents: write`.

Les quatre fichiers présents dans ce dossier constituent l'arbre d'exécution final prévu pour la branche dédiée.

## Fichiers finaux

- `index.html` : cœur V2.4.9 autonome, sans téléchargement ni réécriture de l'ancien index.
- `search-enhancement.js` : recherche unifiée, compteur dynamique et invalidation après mutation des recettes.
- `sw.js` : cache V2.4.9 atomique, repli hors ligne et purge ciblée.
- `mon-carnet-v17.png` : icône originale du dépôt, conservée à l'identique.

Empreintes SHA-256 :

```text
446EDB9E07CA394B89BB18E35423D30D523EA3740F760AABE2356EB6382CF109  index.html
839188ED1DC8B86707666B50B1C8F69BED7352041FB581D32CD2FBF128981F18  mon-carnet-v17.png
B466A35D085CDA714720F6D63324C7CC596AADFAEBDD5F6A443DFC1CB5E3928E  search-enhancement.js
3409ED97EB4C0AF9D7DEC5171DD77374F679ADB0569C2B69A6EFC80CA3EA263B  sw.js
```

## Consolidation effectuée

- Intégration directe de toutes les corrections de la coque V2.4.8 dans `index.html`.
- Suppression de `BASE_COMMIT`, des sources CDN, de `patchSource()`, du cache de source et de `document.write()`.
- Identité active unique V2.4.9 dans le titre, l'interface, les exports, les impressions, le mode de secours et le service worker.
- Conservation de la base `mon-carnet-cuisine-v1`, version 1, et de ses magasins `recipes`, `plans` et `settings`.
- Aucune suppression de base, aucune migration de schéma et aucune normalisation automatique du contenu des recettes au démarrage.
- Conservation du mode de secours `mon-carnet-storage-v2-3-3` et de la restauration différée `mon-carnet-restore-pending-v234`.
- Conservation du planning midi/soir, avec « Ce midi » avant 14 h et masquage après 14 h.
- Conservation du transfert structuré Clair Courses vers l'unique destination officielle, avec `transfer`, `mcjson`, articles et quantités.
- Recherche dans le titre, les ingrédients, la source, l'appareil, le type, la catégorie, la saison et les notes ; favoris et filtres utilisables sans texte.
- Compteur réel de recettes, accents, ligatures, pluriels, préfixes de deux lettres, petite faute et transposition.
- Invalidation immédiate de l'index après ajout, modification, favori, photo, suppression, import ou restauration.
- Limitation à 50 cartes, 20 photos et deux chargements d'image simultanés.
- Service worker avec précache complet obligatoire, validation du marqueur V2.4.9, repli sur 404/5xx, cache exact du script versionné et absence de boucle de rechargement.

## Fichiers à supprimer sur la branche

Leur absence de référence et de rôle d'exécution a été contrôlée :

- `mon-carnet-v2.2-test.html` : ancienne coque de test V2.2.
- `mon-carnet-v2.2-test-corrige(1).html` : ancien doublon de test V2.2.
- `repair.html` : ancienne page de réparation manuelle du service worker, rendue inutile par la mise à jour atomique.
- `stabilisation-v236.js` : ancienne rustine de démarrage non référencée.
- `Clair courses - Instructions de recherche GitHub.html` : copie de conversation/documentation, sans dépendance d'exécution.
- `import.html` : ancien récepteur de test Clair Courses dans le mauvais dépôt ; le pont de production cible exclusivement `https://ferdinand373.github.io/clair-courses/import.html`.

Ces suppressions restent récupérables dans l'historique Git.

## Contrôles réussis

- Analyse syntaxique Node de `sw.js`, `search-enhancement.js` et du script intégré à l'index.
- Contrôle de l'arbre final : quatre actifs réels, aucune référence à `mon-carnet-core.js`, au vieux commit, à jsDelivr, à raw.githubusercontent.com ou à Clair Courses TEST.
- Tests de recherche : champs demandés, accents, `œ`, singulier/pluriel, préfixe, transposition, favori et compteur dynamique.
- Tests instrumentés du planning à 13 h et 14 h.
- Test du contrat Clair Courses : destination officielle, `transfer`, `mcjson`, articles, quantités et durée de vie de 30 minutes.
- Tests simulés du service worker : installation atomique, échec d'actif, purge ciblée, anti-empoisonnement, repli 503/hors ligne, refus d'une coque V2.4.8 et ressource future versionnée.
- Test dans un navigateur réel : démarrage sans erreur, recherche/filtres, ajout, modification, suppression, retour fiche vers résultats, masquage après 14 h et réouverture hors ligne.
- Vérification de l'icône originale : blob Git `7eac85b0f684133f9f604b96f5406ebec0a70d49`, 2 595 octets.

## Contrôles manuels encore nécessaires

- Réautoriser l'application GitHub de Codex sur `Ferdinand373/Mon-carnet-de-cuisine` avec accès en écriture au contenu, puis publier uniquement `codex/finalisation-mon-carnet-v249`.
- Tester l'URL GitHub Pages de cette branche avant toute fusion.
- Sur un iPhone où la V2.4.8 est déjà installée et contient des données réelles : relever recettes, favoris, plans, réglages et photos ; passer en V2.4.9 en ligne ; forcer la fermeture ; rouvrir ; recommencer en mode avion ; comparer les données sans désinstaller l'application ni effacer les données du site.
- Vérifier l'absence de boucle de mise à jour et le comportement avec deux onglets/clients ouverts pendant le passage V2.4.8 vers V2.4.9.

Ne pas fusionner dans `main` avant ces validations.
