# Notas de la web personal — adrian-web

## LA WEB ESTÁ PUBLICADA: https://adrikroos.github.io/

- Repo: `github.com/Adrikroos/adrikroos.github.io` (público)
- Cada `git push` a `main` redepliega solo en ~30s (GitHub Actions)
- Handle definitivo: **gomezz.exe**
- Avatar IA instalado en `public/adrian.jpg` — para cambiarlo basta
  reemplazar ese archivo (un selfie real funcionaría igual de bien)

## Cómo arrancarla en local (para editar y probar)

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

## Mejoras pendientes

- [x] Foto/avatar cyber en la portada — avatar IA instalado
- [x] Capturas reales de ClipLab y StudyOS en sus páginas
- [x] Handle definitivo — gomezz.exe
- [x] Menú móvil con hamburguesa
- [x] Publicar la web — https://adrikroos.github.io/
- [ ] **Capturas de InglesApp y curso de inglés** — sus páginas aún no
      tienen capturas (son Android/Python, más difíciles de fotografiar)
- [ ] **Handles reales de redes** — `@tu_usuario` de placeholder en
      `content.ts` (sección 5). El GitHub real es github.com/Adrikroos
- [ ] **URLs reales de descarga** — pegar URL en `descargas` de cada
      proyecto y el botón "próximamente" se convierte en descarga real
- [ ] **Nombre del canal de YouTube** — pendiente de decisión
- [ ] **Dominio propio** (~10€/año) — gomezz.exe no es dominio válido;
      opciones: gomezz.dev, gomezexe.com, adriangomez.dev… se enlaza en
      Settings > Pages del repo cuando se compre
- [ ] **PRIORIDAD SIGUIENTE: mejorar ClipLab al máximo y luego
      convertirla en app nativa Android** (decisión de Adrián 10-dic)

## Estado técnico

- Vite + React 19 + TypeScript + Tailwind 3.4 + react-router-dom 6
- Bilingüe ES/EN con toggle (contexto en `src/lang.tsx`)
- Animaciones: typewriter en terminal, orbes flotantes, scroll reveal
  (IntersectionObserver), hovers con glow — todas CSS/JS propio, sin librerías
- Git inicializado con commit base — `git log` para verlo
