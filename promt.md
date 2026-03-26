# 🚀 Codex CLI Prompt — Portfolio Website

> **Cara pakai:** Salin seluruh isi blok prompt di bawah dan paste ke Codex CLI kamu dari root folder project (`my-app/`).

---

## 📋 Prompt Lengkap

```
You are an expert frontend developer. I have a fresh Vite + React 19 + TypeScript 5 +
Tailwind CSS v4 + ESLint 9 project already initialized. The folder structure is ready
with `src/`, `public/`, `index.html`, `vite.config.ts`, `tsconfig.json`, etc.

Your task is to build a stunning, modern, fully responsive portfolio website directly
inside this existing project. Do NOT reinitialize or scaffold a new project.
Work within the existing file structure.
```

---

## 🎨 Design Direction

```
Aesthetic: Dark luxury editorial — deep near-black backgrounds, sharp cream/off-white
typography, electric accent color (use `#00FFB2` mint-green as primary accent),
subtle grain texture overlay, asymmetric layouts, generous whitespace with
controlled density sections.

Typography: Import from Google Fonts — use `Syne` (display/headings, weight 700–800)
paired with `DM Sans` (body, weight 300–400). Apply via `@import` in `src/index.css`.

Motion: Use CSS transitions and keyframe animations only (no external animation
libraries). Implement:
- Staggered fade-up on page load for hero elements
- Smooth scroll-triggered reveal for each section (use IntersectionObserver in a
  custom hook)
- Subtle hover effects on cards and buttons (scale, glow, underline sweep)
- Cursor glow trail effect via a small fixed div that follows mouse

Color palette (define as CSS variables in `src/index.css`):

  --bg-primary:    #0a0a0a
  --bg-secondary:  #111111
  --bg-card:       #161616
  --text-primary:  #f0ede6
  --text-muted:    #7a7a7a
  --accent:        #00FFB2
  --accent-dim:    #00ffb230
  --border:        #222222
```

---

## 📁 File Structure

```
src/
  index.css                          ← global styles, CSS vars, fonts, base reset
  main.tsx                           ← entry point (keep as-is)
  App.tsx                            ← main layout, imports all sections
  hooks/
    useIntersectionObserver.ts       ← reusable scroll reveal hook
  components/
    Navbar.tsx                       ← sticky nav + mobile hamburger
    Hero.tsx                         ← full-viewport hero section
    About.tsx                        ← about section
    Skills.tsx                       ← skills section
    Experience.tsx                   ← experience/timeline section
    Projects.tsx                     ← projects grid section
    Contact.tsx                      ← contact section
    Footer.tsx                       ← minimal footer
    CursorGlow.tsx                   ← mouse glow trail effect
```

---

## 📐 Section Specs

### Navbar
```
- Fixed top, blur backdrop (backdrop-blur-md), border-bottom var(--border)
- Left: name/logo in Syne font with accent dot
- Right: nav links (About, Skills, Experience, Projects, Contact)
  — desktop horizontal, mobile hamburger menu slides in from right
- Active link highlighted with accent color underline
- Smooth scroll to sections on click
```

### Hero
```
- Full viewport height (min-h-screen), left-aligned content
- Large display text: "Hi, I'm [Name]" — Syne 700, ~80px desktop / 48px mobile
- Subtitle: typewriter cycling effect between 3 roles:
    "Frontend Developer", "UI/UX Enthusiast", "React Specialist"
  — implement with pure CSS/JS, no libraries
- Short bio paragraph in DM Sans
- Two CTA buttons:
    "View Projects"  → filled, accent background
    "Download CV"    → outlined, accent border
- Right side: abstract SVG geometric decoration (layered circles/rings in accent
  color, semi-transparent, slow rotation animation)
- Staggered fade-up animation on load (delay each element by 100ms increments)
```

### About
```
- Two-column desktop, single column mobile
- Left: stylized square div with gradient border + dark bg + centered initials
  (placeholder for profile photo)
- Right: bio paragraph + 3 highlight stat cards below:
    "3+ Years Experience" | "20+ Projects" | "5+ Happy Clients"
  — small cards with accent left border
```

### Skills
```
- Section title with decorative line
- Grouped into categories: Frontend | Tools & DevOps | Design
- Each skill: pill/badge with emoji icon + name
- Hover: accent glow border
- Staggered scroll reveal animation
```

### Experience
```
- Vertical timeline layout
- Alternating left/right on desktop, single column mobile
- Each entry: company name, role, date range, bullet point descriptions
- Timeline center line with accent-colored dot markers
- Scroll reveal animation
```

### Projects
```
- Grid: 3 columns desktop | 2 tablet | 1 mobile
- Each project card:
    • Dark card background (var(--bg-card))
    • Top: colored category tag
    • Title in Syne font
    • Short description
    • Tech stack pills
    • Bottom: GitHub + Live Demo icon links (inline SVG)
    • Hover: card lifts (translateY -4px) + accent glow shadow
- Include 4–6 realistic placeholder projects
```

### Contact
```
- Two-column layout:
    Left:  heading + contact info (email, LinkedIn, GitHub) with icons
    Right: contact form — Name, Email, Message fields
           styled inputs with accent focus ring + submit button
- Form is UI-only (no backend) — show success state on submit
- Section background slightly lighter for visual break
```

### Footer
```
- Single row: copyright text left | social icon links right
- Minimal, small DM Sans text
```

---

## ⚙️ Technical Requirements

### Tailwind CSS v4
```
Use utility classes throughout. Define custom values via CSS variables in index.css.
Use @theme or direct CSS var references for v4 compatibility.
```

### TypeScript
```
- All components must be .tsx with proper typing
- Props interfaces defined for every component
- No `any` types allowed
```

### Responsive Breakpoints
```
Mobile-first. Every section must look great at:
  375px | 768px | 1024px | 1440px

Use Tailwind responsive prefixes: sm: | md: | lg: | xl:
```

### Performance
```
- Lazy load sections with IntersectionObserver
- No heavy external libraries
- Minimal re-renders
```

### Accessibility
```
- Semantic HTML: <section>, <nav>, <header>, <main>, <footer>
- All interactive elements keyboard accessible
- aria-label on icon-only buttons
- Sufficient color contrast (WCAG AA minimum)
```

### Custom Hook — `useIntersectionObserver.ts`
```ts
// Returns a ref and boolean `isVisible`
// Once visible, stays visible (one-shot reveal)
// Threshold: 0.15
```

---

## 🔧 Files to Modify

### `index.html`
```
- Update <title> → "Your Name | Portfolio"
- Add <meta name="description"> tag
```

### `src/index.css`
```css
/* Add these in order: */

/* 1. Google Fonts import */
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400&display=swap');

/* 2. CSS Variables */
:root {
  --bg-primary:   #0a0a0a;
  --bg-secondary: #111111;
  --bg-card:      #161616;
  --text-primary: #f0ede6;
  --text-muted:   #7a7a7a;
  --accent:       #00FFB2;
  --accent-dim:   #00ffb230;
  --border:       #222222;
}

/* 3. Base reset */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* 4. Base HTML */
html {
  scroll-behavior: smooth;
  font-family: 'DM Sans', sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
}

/* 5. Grain overlay utility class (SVG noise background) */
/* 6. .fade-up keyframe animation for scroll reveals */
```

### `src/App.tsx`
```tsx
// Import and render all sections in this order:
// <Navbar>, <Hero>, <About>, <Skills>, <Experience>,
// <Projects>, <Contact>, <Footer>, <CursorGlow>

// Wrap everything in: <div style={{ overflowX: 'hidden' }}>
```

---

## ✅ Final Checklist

After generating all files, verify:

- [ ] All components render without TypeScript errors
- [ ] Tailwind classes are valid for v4
- [ ] All sections have correct `id` attributes for scroll nav
- [ ] Mobile hamburger menu opens and closes correctly
- [ ] Typewriter effect cycles smoothly between roles
- [ ] Scroll reveal works on all sections
- [ ] Contact form shows success state on submit
- [ ] No `console.error` or unresolved imports
- [ ] Fully responsive at 375px, 768px, 1024px, 1440px

---

## 🗂️ Generation Order

```
Generate all files completely. Do not truncate. Follow this order:

 1. src/index.css
 2. src/hooks/useIntersectionObserver.ts
 3. src/components/CursorGlow.tsx
 4. src/components/Navbar.tsx
 5. src/components/Hero.tsx
 6. src/components/About.tsx
 7. src/components/Skills.tsx
 8. src/components/Experience.tsx
 9. src/components/Projects.tsx
10. src/components/Contact.tsx
11. src/components/Footer.tsx
12. src/App.tsx
13. index.html (modifications only)
```

---

## 💡 Tips Penggunaan

| Situasi | Solusi |
|---|---|
| Codex memotong output | Lanjutkan: *"Continue from [nama file terakhir]"* |
| Error TypeScript | Paste error ke Codex, minta fix |
| Tailwind class tidak jalan | Pastikan Tailwind v4 plugin aktif di `vite.config.ts` |
| Preview hasil | Jalankan `npm run dev` setelah semua file dibuat |

> **Jalankan Codex dari root folder** `my-app/` agar semua path file terdeteksi dengan benar.