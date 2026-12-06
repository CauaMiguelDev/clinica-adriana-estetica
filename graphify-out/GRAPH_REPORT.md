# Graph Report - site-complete-improvement-89f232  (2026-12-05)

## Corpus Check
- 90 files · ~75,856 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .graphify-bak 1)

## Summary
- 990 nodes · 1573 edges · 33 communities (29 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c960f0a6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Redirect
- Three.js Textures
- Three.js Textures
- package.json
- Three.js Shaders
- Three.js Shaders
- Three.js Loaders
- Three.js Loaders
- Espaço Cuide-se Bem
- Three.js Interaction
- Three.js Interaction
- Common Effects
- Common Effects
- Three.js Lighting
- Three.js Lighting
- Three.js Animation
- Three.js Geometry
- Three.js Animation
- Three.js Geometry
- Three.js Fundamentals
- Three.js Materials
- Three.js Fundamentals
- Three.js Materials
- Hero.tsx
- compilerOptions
- AGENTS.md
- layout.tsx
- Navbar.tsx
- .eslintrc.json
- deploy.mjs
- .claude/CLAUDE.md
- postcss.config.mjs
- data.ts

## God Nodes (most connected - your core abstractions)
1. `Reveal()` - 32 edges
2. `SectionHeading()` - 32 edges
3. `waLink()` - 30 edges
4. `react` - 27 edges
5. `lucide-react` - 25 edges
6. `framer-motion` - 24 edges
7. `next` - 24 edges
8. `CLINIC` - 21 edges
9. `Three.js Materials` - 21 edges
10. `Three.js Materials` - 21 edges

## Surprising Connections (you probably didn't know these)
- `A home, dobra por dobra` --references--> `BookingTeaser()`  [INFERRED]
  docs/mapa-do-site.md → src/components/sections/Booking.tsx
- `Rotas` --references--> `PageHeader()`  [INFERRED]
  README.md → src/components/ui/PageHeader.tsx
- `Vocabulário` --references--> `useIntroReady()`  [INFERRED]
  DESIGN.md → src/lib/intro.ts
- `Vocabulário` --references--> `RevealImage()`  [INFERRED]
  DESIGN.md → src/components/ui/Media.tsx
- `Vocabulário` --references--> `spotGroup()`  [INFERRED]
  DESIGN.md → src/components/ui/Media.tsx

## Import Cycles
- None detected.

## Communities (33 total, 4 thin omitted)

### Community 0 - "Redirect"
Cohesion: 0.29
Nodes (7): metadata, Page(), metadata, Page(), metadata, Page(), Redirect()

### Community 1 - "Three.js Textures"
Cohesion: 0.04
Nodes (44): Accessing UVs, Background Options, Basic Loading, Canvas Texture, Color Space, Compressed Textures, Cube Textures, CubeCamera (+36 more)

### Community 2 - "Three.js Textures"
Cohesion: 0.04
Nodes (44): Accessing UVs, Background Options, Basic Loading, Canvas Texture, Color Space, Compressed Textures, Cube Textures, CubeCamera (+36 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (36): dependencies, framer-motion@^11.11.9, lucide-react@^0.451.0, next@^14.2.35, react@18.3.1, react-dom@18.3.1, devDependencies, autoprefixer@^10.4.20 (+28 more)

### Community 4 - "Three.js Shaders"
Cohesion: 0.06
Nodes (33): Common Injection Points, Common Material Properties, Common Shader Patterns, Debugging Shaders, Dissolve Effect, Extending Built-in Materials, External Shader Files, Fresnel Effect (+25 more)

### Community 5 - "Three.js Shaders"
Cohesion: 0.06
Nodes (33): Common Injection Points, Common Material Properties, Common Shader Patterns, Debugging Shaders, Dissolve Effect, Extending Built-in Materials, External Shader Files, Fresnel Effect (+25 more)

### Community 6 - "Three.js Loaders"
Cohesion: 0.06
Nodes (32): ArrayBuffer, Async/Promise Loading, Blob URL, Built-in Cache, Caching, CubeTextureLoader, Custom Asset Manager, Custom Path/URL (+24 more)

### Community 7 - "Three.js Loaders"
Cohesion: 0.06
Nodes (32): ArrayBuffer, Async/Promise Loading, Blob URL, Built-in Cache, Caching, CubeTextureLoader, Custom Asset Manager, Custom Path/URL (+24 more)

### Community 8 - "Espaço Cuide-se Bem"
Cohesion: 0.05
Nodes (33): graphify, 1. Cor, 2. Tipografia, 3. Espaçamento e forma, 4. Estados, 5. Movimento, 6. Ícones, 7. O que foi removido e por quê (+25 more)

### Community 9 - "Three.js Interaction"
Cohesion: 0.07
Nodes (29): Basic Raycasting, Box Selection, Camera Controls, Click to Select, DragControls, Efficient Raycasting, Event Handling Best Practices, FirstPersonControls (+21 more)

### Community 10 - "Three.js Interaction"
Cohesion: 0.07
Nodes (29): Basic Raycasting, Box Selection, Camera Controls, Click to Select, DragControls, Efficient Raycasting, Event Handling Best Practices, FirstPersonControls (+21 more)

### Community 11 - "Common Effects"
Cohesion: 0.07
Nodes (28): Bloom (Glow), Chromatic Aberration, Color Correction, Combining Multiple Effects, Common Effects, Custom ShaderPass, Depth of Field (DOF), EffectComposer Setup (+20 more)

### Community 12 - "Common Effects"
Cohesion: 0.07
Nodes (28): Bloom (Glow), Chromatic Aberration, Color Correction, Combining Multiple Effects, Common Effects, Custom ShaderPass, Depth of Field (DOF), EffectComposer Setup (+20 more)

### Community 13 - "Three.js Lighting"
Cohesion: 0.07
Nodes (27): AmbientLight, Common Lighting Setups, Contact Shadows (Fake, Fast), Cube Texture Environment, DirectionalLight, DirectionalLight Shadows, Enable Shadows, Environment Lighting (IBL) (+19 more)

### Community 14 - "Three.js Lighting"
Cohesion: 0.07
Nodes (27): AmbientLight, Common Lighting Setups, Contact Shadows (Fake, Fast), Cube Texture Environment, DirectionalLight, DirectionalLight Shadows, Enable Shadows, Environment Lighting (IBL) (+19 more)

### Community 15 - "Three.js Animation"
Cohesion: 0.07
Nodes (26): Additive Blending, Animating Morph Targets, Animation Blending, Animation System Overview, Animation Utilities, AnimationAction, AnimationClip, AnimationMixer (+18 more)

### Community 16 - "Three.js Geometry"
Cohesion: 0.07
Nodes (26): Advanced Shapes, Basic Shapes, BufferAttribute Types, BufferGeometry, Built-in Geometries, Center Geometry, Clone and Transform, Common Patterns (+18 more)

### Community 17 - "Three.js Animation"
Cohesion: 0.07
Nodes (26): Additive Blending, Animating Morph Targets, Animation Blending, Animation System Overview, Animation Utilities, AnimationAction, AnimationClip, AnimationMixer (+18 more)

### Community 18 - "Three.js Geometry"
Cohesion: 0.07
Nodes (26): Advanced Shapes, Basic Shapes, BufferAttribute Types, BufferGeometry, Built-in Geometries, Center Geometry, Clone and Transform, Common Patterns (+18 more)

### Community 19 - "Three.js Fundamentals"
Cohesion: 0.08
Nodes (24): Cameras, Clock for Animation, Color, Common Patterns, Coordinate System, Core Classes, Euler, Group (+16 more)

### Community 20 - "Three.js Materials"
Cohesion: 0.08
Nodes (24): Built-in Uniforms (auto-provided), Car Paint Example, Common Material Properties, Environment Maps, Glass Material Example, LineBasicMaterial & LineDashedMaterial, Material Cloning and Modification, Material Types Overview (+16 more)

### Community 21 - "Three.js Fundamentals"
Cohesion: 0.08
Nodes (24): Cameras, Clock for Animation, Color, Common Patterns, Coordinate System, Core Classes, Euler, Group (+16 more)

### Community 22 - "Three.js Materials"
Cohesion: 0.08
Nodes (24): Built-in Uniforms (auto-provided), Car Paint Example, Common Material Properties, Environment Maps, Glass Material Example, LineBasicMaterial & LineDashedMaterial, Material Cloning and Modification, Material Types Overview (+16 more)

### Community 23 - "Hero.tsx"
Cohesion: 0.07
Nodes (43): framer-motion, react, Hero(), HeroArt(), RATING, rise(), Seal(), EASE (+35 more)

### Community 25 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 27 - "layout.tsx"
Cohesion: 0.07
Nodes (37): businessSchema, display, metadata, RootLayout(), sans, viewport, Footer(), ScrollProgress() (+29 more)

### Community 28 - "Navbar.tsx"
Cohesion: 0.13
Nodes (17): BOOK, clean(), DesktopNav(), item, LINKS, list, MegaPanel(), MobileMenu() (+9 more)

### Community 29 - ".eslintrc.json"
Cohesion: 0.33
Nodes (5): extends, rules, @next/next/no-img-element, react/no-unescaped-entities, next/core-web-vitals

### Community 34 - "data.ts"
Cohesion: 0.05
Nodes (96): Vocabulário, lucide-react, next, ContatoPage(), metadata, Home(), metadata, ServicosPage() (+88 more)

## Knowledge Gaps
- **1 isolated node(s):** `next/core-web-vitals`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 633 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Hero.tsx` to `Redirect`, `data.ts`, `package.json`, `layout.tsx`, `Navbar.tsx`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **What connects `next/core-web-vitals` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Three.js Textures` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `next` connect `data.ts` to `Redirect`, `package.json`, `Hero.tsx`, `layout.tsx`, `Navbar.tsx`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Three.js Textures` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `Hero.tsx` to `layout.tsx`, `data.ts`, `package.json`, `Navbar.tsx`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06477732793522267 - nodes in this community are weakly interconnected._