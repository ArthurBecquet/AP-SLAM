# Sprint 3 – Rétrospective

- **Date** : 24/11/2026 – Séance 10 (Mission 13-5)
- **Équipe** : Léo (SLAM), Arthur et Jean (SISR)
- **Règle** : on parle de notre façon de travailler, pas du produit, et on cherche des améliorations, pas des coupables.

## Ce qu'on garde

- Les **tests unitaires** automatiques (31 tests PHPUnit) : on voit tout de suite si quelque chose casse.
- Les **fiches de recette avec captures** au format LPF Clinique : la preuve est claire pour la démo.
- **Git propre** : une branche par gros changement, une Pull Request, puis une version taguée (v0.1, v0.2).
- Les **questions au Product Owner** écrites sur Trello, au lieu de deviner les règles.

## Ce qu'on arrête

- **Découvrir l'environnement de déploiement en fin de sprint** : on a vu trop tard qu'une appli Java de bureau ne pouvait pas tourner sur le serveur LAMP. Il a fallu repasser l'appli en PHP pendant la dernière séance.
- **Avoir plusieurs copies du projet** (IdeaProjects, htdocs, zip) : on ne savait plus laquelle était la bonne.
- **Régler les accès au serveur au dernier moment** (fenêtre d'identification, droits d'écriture sur `/var/www/html`, compte MySQL).

## Ce qu'on essaie

- Valider avec les SISR, **dès le début du sprint**, où et comment l'appli sera déployée.
- Faire **une répétition de la démo sur le vrai serveur** la séance d'avant la Sprint Review.
- Mettre Trello et GitHub à jour **à la fin de chaque séance**, pas en rattrapage.

## Actions d'amélioration retenues

| # | Action | Responsable | Pour quand | Comment on vérifie |
|---|---|---|---|---|
| 1 | Pour chaque besoin d'infra (serveur, droits, compte, base), créer une carte Trello « Besoin infra » avec une date limite, et faire valider le déploiement par les SISR dès la 1re séance du sprint. | Léo (demande) / Arthur (SISR, réponse) | 1re séance du Sprint 4 | Les cartes « Besoin infra » existent et sont traitées avant la séance 3 du sprint. |
| 2 | Un seul dossier de travail (`C:\xampp\htdocs\AP-SLAM`, relié à GitHub) ; supprimer les anciennes copies. | Léo | Début du Sprint 4 | Plus qu'un dossier du projet sur le PC. |
| 3 | En fin de séance : Trello à jour + commit/push, et répétition de la démo sur le serveur à l'avant-dernière séance. | Léo | Chaque séance du Sprint 4 | Trello et GitHub montrent une mise à jour à chaque date de séance. |

> Proposition préparée avant la séance : l'équipe peut modifier les actions ou les responsables pendant la rétrospective.
