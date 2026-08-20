# Undercurrent

> **A private attention map for the thoughts that are not ready to become tasks.**

Undercurrent is an experimental, browser-local application for noticing and relating to fragments of attention. Instead of forcing every thought into a deadline, priority list, or productivity score, it lets a person capture a signal, map its pull, and choose one small relationship with it.

## The idea

An unfinished thought can be a curiosity, an active pull, or a weight that deserves acknowledgment. Undercurrent calls these states **Sparks**, **Currents**, and **Anchors**. They are not rankings. They are a lightweight language for seeing what is already moving below the surface.

| Current | Meaning | Example relationship |
| --- | --- | --- |
| Spark | An emerging curiosity worth keeping open. | Touch it for two minutes. |
| Current | Something with an active pull. | Tend it with one deliberate next move. |
| Anchor | A weight that asks to be seen. | Let it rest without asking it to resolve now. |

## Main interactions

The application starts with an interactive field of sample signals. Select a signal to inspect it, then choose one of three relationships: **Touch**, **Tend**, or **Let Rest**. The gesture is a lightweight mark of intent, not a completion score.

Use **Capture a signal** to add your own fragment. Enter a natural-language thought, give it a current, and place it in the field. The map changes immediately and keeps the selected fragment visible in the relationship panel.

## Privacy and persistence

Undercurrent does not use an account, remote database, or recommendation engine. The current map is stored only in the browser’s local storage under `undercurrent-fragments`. Clearing browser storage, opening a different browser, or moving to another device resets the locally stored map.

> The tool intentionally provides structure without deciding what should matter. You remain responsible for interpreting the map and choosing your next relationship.

## Run locally

```bash
pnpm install
pnpm dev
```

Create a production build with:

```bash
pnpm build
```

## Technology

The project is a static React application built with TypeScript and Vite. It uses only browser APIs for persistence and does not require environment variables, database credentials, or an external service.

## Customization

The `seedFragments` constant in `src/App.tsx` defines the initial map. You can change the initial fragments, currents, and locations to make a different first-run experience. The visual system is defined in `src/App.css`, and global typography is set in `src/index.css`.

## License

No license has been declared. Add an explicit license before distributing or accepting external contributions.
