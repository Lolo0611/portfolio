# Portfolio — Laura Scolan

Next.js (App Router), React et Tailwind CSS. Les effets (particules, graphe 3D,
parcours horizontal) sont écrits sans librairie d'animation et se désactivent si
le visiteur préfère réduire les animations.

## Démarrer

```bash
npm install
```

```bash
npm run dev
```

## Modifier le contenu

Les textes des projets, du parcours, de la stack et du contact sont dans
`app/_data/content.ts`.

## Version pour les LLM

Le contenu du site est aussi servi en Markdown sur `/portfolio.md` et
`/llms.txt`, généré depuis le même fichier.

## Outils d'assistance au code

- [rtk](https://github.com/rtk-ai/rtk) compresse la sortie des commandes.
  Configuration du projet : `CLAUDE.md` et `.rtk/filters.toml`.
- [CodeGraph](https://github.com/colbymchenry/codegraph) indexe le code.
  Configuration : `.mcp.json` et `.claude/`. L'index est propre à chaque
  machine, à créer une fois :

```bash
codegraph init
```

## Référencement

Définir `NEXT_PUBLIC_SITE_URL` (ex. `https://mon-domaine.fr`) là où le site est construit :
l’URL canonique, le sitemap et l’aperçu de partage en dépendent. Sur Vercel, le domaine de
production est utilisé si la variable est absente.

L’image de partage est générée par `app/opengraph-image.tsx`.
