[English](README.md) | Français

# cadence

Un mod Claude Code : un bandeau au-dessus du prompt qui montre ce qui reste de vos quotas sur 7 jours et sur
5 heures, quand chaque fenêtre se réinitialise, si le cache du prompt est chaud ou froid, et ce que coûterait
le prochain message pour le recharger. Un bouton **Burn** ouvre
[Agent Burn Windows](#1-agent-burn-windows-facultatif-à-installer-dabord) pour l'historique et les graphes
de projection.

## Apparences

| Apparence | Rendu |
|---|---|
| `theme-look` (par défaut) | suit votre thème Claude actuel, clair ou sombre : couleurs du thème, voile translucide (`none`, `light`, `medium`) au lieu d'un bandeau plein, dessins du cache recolorés pour le clair et le sombre, dans la police d'Agent Burn Windows (Segoe UI Variable), et une tête de chat animée comme mascotte du cache, endormie quand le cache est froid |
| `ribbon-original` | Ribbon tel qu'il était livré (bandeau brun foncé, orange et jaune, carte du cache, son robot pixel), quel que soit le thème |

Dans les deux apparences, **USAGE** plie et déplie la carte du cache, et le bouton **Burn** se trouve au bout
du bandeau.

Réglages : `look`, `veil`, `burnButton`, `agentBurnPath` (menu de configuration du plugin, ou
`/plugin configure cadence@cadence` dans une session terminal).

## Installation (par machine)

### 1. Agent Burn Windows (facultatif, à installer d'abord)

Le bouton **Burn** ne fait qu'ouvrir une autre application : Cadence ne dessine aucun graphe. Pour en
profiter, installer **Agent Burn Windows** avant Cadence :
[scarlabeboy/agent-burn-windows-wsl — Releases](https://github.com/scarlabeboy/agent-burn-windows-wsl/releases)
(MIT). Lancer son installeur Windows ; il s'installe par défaut dans `%LOCALAPPDATA%\Agent Burn Windows\`,
là où Cadence le cherche. Installé ailleurs : renseigner `agentBurnPath`.

Avant de l'installer : l'application lit la connexion OAuth de Claude Code pour interroger les quotas.
Laisser son réglage « Renew the Claude Code sign-in » désactivé (par défaut) pour qu'elle ne réécrive jamais
`~\.claude\.credentials.json`. L'historique des quotas n'est enregistré que lorsque l'application tourne.
Elle est maintenue par son auteur, pas par Cadence.

Sans elle, passer `burnButton` à `false` pour masquer le bouton.

### 2. Cadence

```powershell
claude plugin marketplace add MoebiuS451/cadence
claude plugin install cadence@cadence
```

Ribbon et Cadence dessinent chacun un bandeau : désactiver Ribbon d'abord
(`claude plugin disable ribbon@robonuggets`), puis ouvrir une nouvelle session.

## Fonctionnement

Le mod ne calcule et ne télécharge rien : les quotas viennent de Claude Code lui-même (`session.usage()`,
`session.measure`), comme dans Ribbon. Il ne lit aucun jeton et ne fait aucun appel réseau. Le seul programme
qu'il lance est PowerShell, quand on appuie sur **Burn**, pour ouvrir, restaurer ou réduire la fenêtre
d'Agent Burn Windows.

Limites héritées de Ribbon : chaud ou froid se déduit d'une durée de vie supposée du cache de 60 minutes, et
les coûts viennent d'une table de prix fixe (`hooks/cache-art.ts`). Ce sont des estimations.

## Un fork de Ribbon

Cadence est un **fork de [Ribbon](https://github.com/robonuggets/ribbon)** de Jay E / RoboNuggets (MIT,
version 1.0.0, commit `eecb8f9`). Ribbon n'est plus maintenu depuis le 2026-10-20. Cadence en garde le code
et l'historique Git et s'en écarte le moins possible : `ribbon-original` est l'apparence de Ribbon, avec USAGE
à la place du bouton Show / Hide et Burn à son emplacement.

Agent Burn Windows dérive d'[agent-burn](https://github.com/Melvynx/agent-burn) (Melvynx), lui-même dérivé de
[ccusage](https://github.com/ccusage/ccusage).

Le README d'origine de Ribbon est conservé dans [docs/README-ribbon.md](docs/README-ribbon.md). La licence MIT
de Ribbon s'applique ; les modifications de Cadence sont publiées sous la même licence.

## Développement

```powershell
claude plugin validate .
claude plugin test .
```

Versions : seul le numéro de build avance tant que le projet n'est pas finalisé (0.5.0, 0.5.1, 0.5.2…).
