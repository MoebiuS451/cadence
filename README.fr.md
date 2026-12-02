[English](README.md) | Français

<img src=".claude-plugin/icon.png" alt="Le chat de Cadence" width="96" align="right">

# Cadence

Un mod Claude Code : un bandeau au-dessus du prompt qui montre ce qui reste de vos quotas sur 7 jours et sur
5 heures, quand chaque fenêtre se réinitialise, si le cache du prompt est chaud ou froid, et ce que coûterait
le prochain message pour le recharger. Un bouton **Burn** ouvre
[Agent Burn Windows](#agent-burn-windows-facultatif) pour l'historique et les graphes de projection. Le
README anglais fait foi.

Fait partie des [mods MoebiuS451](https://github.com/MoebiuS451/claude-plugins) : une seule marketplace pour
Cadence et les fonds animés de l'app desktop.

![Le bandeau en apparence theme-look sur thème clair : cache chaud au-dessus du prompt, puis cache froid avec la carte dépliée ; en dessous, le thème sombre avec cache froid et fenêtre de 5 heures presque épuisée](docs/preview.png?v=2026-11-30b)

Cadence s'appuie sur [Ribbon](https://github.com/robonuggets/ribbon) de Jay E / RoboNuggets : il part du code
de Ribbon et y ajoute sa propre apparence, un chat pour mascotte et le bouton Burn (voir
[Crédits et licence](#crédits-et-licence)).

## Ce qu'il fait

- **Quotas** : les fenêtres de 7 jours et de 5 heures en points, la part restante et le délai avant chaque
  remise à zéro.
- **Cache du prompt** : WARM avec les minutes restantes, ou COLD une fois le cache expiré, avec le coût estimé
  du rechargement de la conversation au prochain message. Le chat bouge tant que le cache est chaud et dort
  quand il est froid.
- **USAGE** plie et déplie la carte du cache (graphes et colonnes de coût).
- **Burn** (🔥, une flamme pour tenir dans n'importe quelle police de thème) ouvre, restaure ou réduit Agent
  Burn Windows.

## Apparences

| Apparence | Rendu |
| :-- | :-- |
| `theme-look` (par défaut) | Suit votre thème Claude actuel, clair ou sombre : couleurs du thème, voile translucide au lieu d'un bandeau plein, dessins du cache recolorés pour le clair et le sombre, dans la police d'Agent Burn Windows (Segoe UI Variable), et le chat animé |
| `ribbon-original` | L'apparence d'origine de Ribbon (bandeau brun foncé, orange et jaune, carte du cache, son robot pixel), conservée en hommage |

## Installation

### Depuis la marketplace MoebiuS451 (recommandé)

Dans l'app Claude desktop (onglet Code), où `/plugin` ne fonctionne pas : cliquer sur **+** à côté de la zone
de saisie, puis **Plugins**, **Add marketplace** avec `MoebiuS451/claude-plugins`, puis **Add plugin** et
choisir **usage-cadence**.

Dans un terminal :

```powershell
claude plugin marketplace add MoebiuS451/claude-plugins
claude plugin install usage-cadence@moebius451
```

Puis ouvrir une nouvelle session. Activer les mises à jour automatiques de la marketplace pour recevoir les
nouvelles versions.

### Installations antérieures

Jusqu'à la 0.5.13, le plugin s'appelait `cadence` (`cadence@cadence`, dépôt `MoebiuS451/cadence`). Cette
installation ne se met plus à jour. La remplacer, puis ouvrir une nouvelle session :

```powershell
claude plugin uninstall cadence@cadence
claude plugin marketplace remove cadence
claude plugin install usage-cadence@moebius451
```

Les réglages repartent de leurs valeurs par défaut.

### Agent Burn Windows (facultatif)

Le bouton **Burn** ne fait qu'ouvrir une autre application : Cadence ne dessine lui-même aucun graphe
d'historique. Pour en profiter, installer **Agent Burn Windows** avant Cadence :
[scarlabeboy/agent-burn-windows-wsl — Releases](https://github.com/scarlabeboy/agent-burn-windows-wsl/releases)
(MIT). Lancer son installeur Windows ; il s'installe par défaut dans `%LOCALAPPDATA%\Agent Burn Windows\`,
là où Cadence le cherche. Installé ailleurs : renseigner `agentBurnPath`.

Avant de l'installer : l'application lit la connexion OAuth de Claude Code pour interroger les quotas.
Laisser son réglage « Renew the Claude Code sign-in » désactivé (par défaut) pour qu'elle ne réécrive jamais
`~\.claude\.credentials.json`. L'historique des quotas n'est enregistré que lorsque l'application tourne.
Elle est maintenue par son auteur, pas par Cadence.

Sans elle, passer `burnButton` à `false` pour masquer le bouton.

## Réglages

Dans la boîte de réglages du plugin, ou `/plugin configure usage-cadence@moebius451` dans une session terminal.

| Réglage | Valeurs (défaut en gras) | Effet |
| :-- | :-- | :-- |
| Band look (`look`) | **theme-look**, ribbon-original | theme-look suit votre thème Claude, avec le chat ; ribbon-original est le bandeau brun de Ribbon avec son robot. |
| Band veil (`veil`) | none, **light**, medium | Opacité du fond du bandeau en theme-look ; none laisse voir le panneau de l'app. Sans effet dans le terminal. |
| Burn button (`burnButton`) | **on**, off | Affiche le bouton flamme qui ouvre Agent Burn Windows ; un second appui le réduit. Windows seulement. |
| Agent Burn Windows path (`agentBurnPath`) | **vide** | Vide : emplacement par défaut de l'installeur ; sinon le chemin complet d'`agent-burn-windows.exe`. |

## Fonctionnement

Le mod ne calcule et ne télécharge rien : les quotas viennent de Claude Code lui-même (`session.usage()`,
`session.measure`). Il ne lit aucun jeton et ne fait aucun appel réseau.

| Hook | Effet |
| :-- | :-- |
| `session.start` | Lit les quotas en cours et redessine le bandeau à intervalle régulier, pour que les comptes à rebours avancent. |
| `classic.SessionStart` | À la reprise ou au fork, reconstitue l'état du cache depuis le temps écoulé depuis la dernière réponse ; après clear ou compact, le remet à zéro. |
| `session.measure` | Tient à jour les fenêtres de quotas et la taille du contexte. |
| `turn.step` | Note l'heure de chaque requête du fil principal (pas celles des sous-agents), pour distinguer chaud et froid. |
| `turn.complete` | Met à jour l'état du cache et l'estimation de coût à la fin de chaque tour. |
| `ui.render` (`AbovePrompt`) | Dessine le bandeau et, déplié, la carte du cache. |

Le seul programme qu'il lance est PowerShell, quand on appuie sur **Burn**, pour ouvrir, restaurer ou réduire
la fenêtre d'Agent Burn Windows. Aucun `eval`, aucune modification de l'app ni de binaire.

Chaud ou froid se déduit d'une durée de vie supposée du cache de 60 minutes, et les coûts viennent d'une table
de prix fixe (`hooks/cache-art.ts`). Ce sont des estimations.

## Crédits et licence

Cadence est un fork de [Ribbon](https://github.com/robonuggets/ribbon) de Jay E / RoboNuggets (MIT). Ribbon a
connu une seule version, la 1.0.0 (commit `eecb8f9`), et aucune depuis le 2026-10-20. Cadence en garde le code
et l'historique Git, et conserve l'apparence de Ribbon sous le nom `ribbon-original`, en hommage : le même
bandeau, avec USAGE à la place du bouton Show / Hide de Ribbon et Burn à son emplacement. Le README d'origine
de Ribbon est conservé dans [docs/README-ribbon.md](docs/README-ribbon.md).

Agent Burn Windows dérive d'[agent-burn](https://github.com/Melvynx/agent-burn) (Melvynx), lui-même dérivé de
[ccusage](https://github.com/ccusage/ccusage).

MIT : la licence de Ribbon s'applique, et les modifications de Cadence sont publiées sous la même licence
([LICENSE](LICENSE)).

## Autres mods MoebiuS451

Fonds animés pour l'app Claude desktop, depuis la même marketplace :
[Desktop Blue Marble](https://github.com/MoebiuS451/claude-desktop-blue-marble),
[Desktop Event Horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon),
[Desktop FourFiveOne](https://github.com/MoebiuS451/claude-desktop-fourfiveone),
[Desktop Matrix Rain](https://github.com/MoebiuS451/claude-desktop-matrix-rain).

## Développement

```powershell
claude plugin validate .
claude plugin test .
```

`tools/banner-light.html` (et `banner.html`, sombre) produisent la bannière de partage (`docs/social-preview.png`, claire ; versions antérieure et sombre conservées à côté), rendue en 1280 x 640 par Edge
sans tête. Versions : seul le numéro de build avance tant que le projet n'est pas finalisé (0.5.0, 0.5.1,
0.5.2…).
