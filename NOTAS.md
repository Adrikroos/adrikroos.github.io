# Notas de la web personal — adrian-web

## Cómo arrancarla (cada vez que quieras verla)

```
cd C:\Users\juana\OneDrive\Desktop\adrian-web
npm run dev
```

Luego abre `http://127.0.0.1:5174` (o el puerto que diga la terminal).

## Dónde se edita todo

**`src/content.ts`** — TODO lo personal vive en este único archivo, con
comentarios en español: handle, tagline, historia, proyectos (+ sus
descargas), metas y redes. Cambiar texto ahí y guardar = la web se
recarga sola con el cambio.

## Estructura

- `src/pages/` — las páginas: HomePage, StoryPage, ProjectsPage,
  ProjectDetailPage, GoalsPage, SocialsPage
- `src/components/` — piezas reutilizables (Hero, Nav, Footer, Reveal…)
- Rutas en `src/App.tsx` — añadir una página = añadir un `<Route>`

## Mejoras pendientes (retomar mañana)

- [ ] **Foto de Adrián con tratamiento cyber** en la portada — selfie real
      con marco neón/efecto que la haga profesional (hueco preparado para
      cuando la tengamos)
- [ ] **Capturas reales de cada proyecto** en sus páginas individuales
      (screenshots de ClipLab, las apps, StudyOS, el curso de inglés)
- [ ] **Decidir el handle definitivo** — ahora es `adri.exe` de placeholder;
      se cambia en una línea de `content.ts` (`identity.handle`)
- [ ] **Handles reales de redes** — YouTube/TikTok/Instagram/X/GitHub tienen
      `@tu_usuario` de placeholder en `content.ts` (sección 5)
- [ ] **URLs reales de descarga** — cuando se suba un exe/APK a GitHub
      Releases o Drive, pegar la URL en `descargas` de cada proyecto y el
      botón "próximamente" se convierte en descarga real automáticamente
- [ ] **Nombre del canal de YouTube** — pendiente de decisión
- [ ] **Publicar la web en internet** — dominio (.com/.dev/.es) + hosting
      gratis (Vercel/Netlify/GitHub Pages) cuando esté lista para enseñar
- [ ] **Camino a app** — la web está hecha con React: cuando toque, se
      convierte en app con Capacitor o se reescribe en React Native/Expo
      reutilizando contenido y diseño

## Estado técnico

- Vite + React 19 + TypeScript + Tailwind 3.4 + react-router-dom 6
- Bilingüe ES/EN con toggle (contexto en `src/lang.tsx`)
- Animaciones: typewriter en terminal, orbes flotantes, scroll reveal
  (IntersectionObserver), hovers con glow — todas CSS/JS propio, sin librerías
- Git inicializado con commit base — `git log` para verlo
