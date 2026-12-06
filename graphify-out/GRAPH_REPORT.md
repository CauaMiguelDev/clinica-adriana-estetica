# Graph Report - site-complete-improvement-89f232  (2026-12-06)

## Corpus Check
- 91 files · ~77,213 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 996 nodes · 1589 edges · 33 communities (28 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `badef86d`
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
- wave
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
1. `SectionHeading()` - 32 edges
2. `Reveal()` - 32 edges
3. `waLink()` - 30 edges
4. `react` - 27 edges
5. `lucide-react` - 27 edges
6. `next` - 26 edges
7. `Three.js Materials` - 21 edges
8. `Three.js Materials` - 21 edges
9. `CLINIC` - 21 edges
10. `framer-motion` - 20 edges

## Surprising Connections (you probably didn't know these)
- `Rotas` --references--> `PageHeader()`  [INFERRED]
  README.md → src/components/ui/PageHeader.tsx
- `A home, dobra por dobra` --references--> `BookingTeaser()`  [INFERRED]
  docs/mapa-do-site.md → src/components/sections/Booking.tsx
- `Vocabulário` --references--> `RevealImage()`  [INFERRED]
  DESIGN.md → src/components/ui/Media.tsx
- `Vocabulário` --references--> `spotGroup()`  [INFERRED]
  DESIGN.md → src/components/ui/Media.tsx
- `Vocabulário` --references--> `SectionHeading()`  [INFERRED]
  DESIGN.md → src/components/ui/TextFx.tsx

## Import Cycles
- None detected.

## Communities (33 total, 5 thin omitted)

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
Nodes (35): graphify, 1. Cor, 2. Tipografia, 3. Espaçamento e forma, 4. Estados, 5. Movimento, 6. Ícones, 7. O que foi removido e por quê (+27 more)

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

### Community 25 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 27 - "layout.tsx"
Cohesion: 0.06
Nodes (44): businessSchema, display, metadata, RootLayout(), sans, viewport, CONTACT, Footer() (+36 more)

### Community 28 - "Navbar.tsx"
Cohesion: 0.06
Nodes (54): BOOK, clean(), DesktopNav(), item, LINKS, list, MegaPanel(), MobileMenu() (+46 more)

### Community 29 - ".eslintrc.json"
Cohesion: 0.33
Nodes (5): extends, rules, @next/next/no-img-element, react/no-unescaped-entities, next/core-web-vitals

### Community 34 - "data.ts"
Cohesion: 0.05
Nodes (96): framer-motion, lucide-react, next, react, ContatoPage(), metadata, Home(), metadata (+88 more)

## Knowledge Gaps
- **1 isolated node(s):** `next/core-web-vitals`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 636 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `data.ts` to `Redirect`, `layout.tsx`, `package.json`, `Navbar.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `next/core-web-vitals` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Three.js Textures` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `react` connect `data.ts` to `layout.tsx`, `Redirect`, `package.json`, `Navbar.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Three.js Textures` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06477732793522267 - nodes in this community are weakly interconnected._
- **Should `Three.js Shaders` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._