# Design

## Direction
Éditorial sombre structuré. Référence : Stripe Press (structure tabulaire), Linear (dark + saturé contrôlé), Are.na (sobriété).

## Color strategy
**Committed.** Violet électrique comme voix de marque.

### Tokens OKLCH
```
dark:
  --canvas:        oklch(9% 0.012 270)    /* quasi-noir teinté violet */
  --surface:       oklch(12.5% 0.016 270)
  --surface-2:     oklch(17% 0.018 270)
  --fg:            oklch(93% 0.006 270)   /* blanc froid */
  --fg-muted:      oklch(58% 0.01 270)
  --accent:        oklch(52% 0.24 290)    /* violet électrique */
  --accent-dim:    oklch(60% 0.22 290)
  --stroke:        oklch(22% 0.02 270)
  --stroke-subtle: oklch(16% 0.015 270)

light:
  --canvas:        oklch(97% 0.005 270)
  --surface:       oklch(99.5% 0.002 270)
  --surface-2:     oklch(94% 0.009 270)
  --fg:            oklch(13% 0.022 270)
  --fg-muted:      oklch(43% 0.013 270)
  --accent:        oklch(44% 0.22 290)
  --accent-dim:    oklch(38% 0.2 290)
  --stroke:        oklch(87% 0.012 270)
  --stroke-subtle: oklch(92% 0.008 270)
```

## Typography
**Geist Sans** uniquement (déjà configuré Next.js). Contraste de poids agressif :
- `.text-display`: `clamp(3.2rem, 10vw, 8rem)` / line-height 0.93 / letter-spacing -0.04em / weight 800
- `.text-label`: 11px / weight 500 / tracking 0.09em / uppercase
- Corps: 1rem / 400
- Meta mono: 0.75rem / Geist Mono

## Layout
- Conteneur: `max-w-5xl px-6` (consistant)
- Homepage: hero display type pleine largeur, puis index tabulaire, puis stack inline
- Projets: liste tabulaire (num, titre, tech, année, →). Zero card-grid.
- ProjectDetail: `lg:grid-cols-[1fr_200px]` — contenu + sidebar sticky
- Contact: `lg:grid-cols-[1fr_280px]` — form + infos

## Components
- **Nav active state**: `border-b border-accent` (underline), pas de bg pill
- **ThemeToggle**: icon nu, pas de border/bg
- **Inputs**: `border-b border-stroke bg-transparent` (underline flat)
- **CTA primaire**: `bg-accent text-canvas rounded` (violet plein)
- **CTA secondaire**: `border border-stroke text-fg-muted` hover → accent
- **Project row**: flex `gap-4`, number mono xs muted, title medium fg, tech mono xs muted, year mono xs muted, arrow →
- **Footer**: une ligne, `py-4`, mono xs

## Motion
- `.animate-in`: `fade-up-in` 0.45s cubic-bezier(0.16,1,0.3,1) — entrée en page
- Stagger via `style={{ animationDelay: 'Xms' }}` (0ms, 90ms, 180ms… +55ms/item)
- `prefers-reduced-motion: reduce` → animation disabled

## Absolute bans respectés
- Pas de side-stripe border > 1px
- Pas de gradient text
- Pas de glassmorphism décoratif
- Pas de card-grid identique
- Pas de hero-metric template
