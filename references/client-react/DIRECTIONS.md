## What this is

This is an **add-on** for existing Huck projects (Podlet or Layout). It adds React as the client-side framework, replacing the default Lit-based client setup.

It can be applied during initial project scaffolding or to an existing project.

## What to do

### 1. Remove existing Lit client files

If the project has existing Lit-based client files (e.g. `client/App.ts`, `client/config.ts`, or any files importing from `lit`, `@warp-ds/elements-core`, or `@lit/context`), **delete them**. The `client/main.ts` file should also be removed since it will be replaced by the scaffold's `client/main.tsx`.

### 2. Copy scaffold files

Copy everything in the `scaffold` directory to the project's destination folder. This adds:
- `client/main.tsx` -- React entry point with preamble, config parsing, and root mount
- `client/App.tsx` -- Minimal starter React component

### 3. Install dependencies

Install the following **dependencies**:
- `react`
- `react-dom`

Install the following **devDependencies**:
- `@vitejs/plugin-react-swc`
- `@types/react`
- `@types/react-dom`

### 4. Update `vite.config`

Add `@vitejs/plugin-react-swc` to the Vite plugins array alongside the existing plugins (VitEik, UnoCSS, etc.). Do not remove existing plugins.

- Import: `import react from '@vitejs/plugin-react-swc'`
- Add `react()` to the `plugins` array
- Update `build.rollupOptions.input` to point to `'./client/main.tsx'`

Example result for a podlet:

```ts
import { defineConfig } from 'vite'
import VitEik, { outputOptions, getBase } from 'viteik'
import Uno from 'unocss/vite'
import react from '@vitejs/plugin-react-swc'
import { getPkgJson } from '@nmp-js/huck/config'

const pkg = await getPkgJson()

export default defineConfig({
  base: getBase({ pkg }),
  plugins: [react(), VitEik(), Uno()],
  build: {
    target: 'esnext',
    rollupOptions: {
      input: './client/main.tsx',
      output: outputOptions,
    },
  },
})
```

For a layout using `@borealis/vite`, add the `react()` plugin to the config's `plugins` array and set `build.rollupOptions.input` to `'./client/main.tsx'` in the same way.

### 5. Update `tsconfig.json`

Ensure the following is set in `compilerOptions`:

```json
"jsx": "react-jsx"
```

If the project already has this setting (common in layouts), no change is needed. If not (common in podlets), add it.

### 6. Update `huck.config`

Two changes are needed in the huck config file (`huck.config.ts` or `huck.config.js`):

#### a. Update the `setup()` function

Change the local JS entry point path from the old entry (e.g. `/client/main.ts` or `/client/main.js`) to `/client/main.tsx`:

```ts
if (isLocal) podlet.js({ value: '/client/main.tsx', type: 'module' })
```

For layouts, the same applies:

```ts
if (isLocal) layout.js({ value: '/client/main.tsx', prefix: false, type: 'module' })
```

The production `eik()` call does not need to change -- Eik resolves entry points from the build output.

#### b. Update the `render()` function

Replace any Lit custom element markup with a plain `<div>` mount point for React.

For a **podlet** that passes config:

```ts
async render({ reply, req }) {
  const adId = req.query.adId
  const config = { adId } satisfies CreateConfigOpts
  const configString = createConfig(config, { raw: true })
  reply.podiumSend(`<div id="app" data-config=${configString}></div>`)
},
```

For a **layout**:

```ts
async render({ incoming, layout, reply, request }) {
  incoming.view = { title: "my-huck-layout" }
  reply.podiumSend(`<div id="app"></div>`)
},
```

The key change is: instead of `<my-app init-config=...></my-app>`, use `<div id="app" data-config=...></div>`. React will mount to this div on the client side.

### 7. Update `eik.json` (if present)

If the project has an `eik.json` file, add the React v19 import map to the `import-map` array (if not already present):

```
https://assets.finn.no/map/react/v19
```

VitEik will automatically externalize packages covered by Eik import maps, so no manual `rollupOptions.external` configuration is needed.

If the project does not have an `eik.json`, no action is needed for this step.
