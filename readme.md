# Cobre Industrial

> An industrial copper theme featuring an oxidised brown background with brushed steel accents and a right-aligned bordered card sidebar. Features a floating tab bar, a dotted toggle button with 180-degree active rotation, and remix-icon file visuals.

| Attribute | Value |
| --- | --- |
| **Author** | jmmalave19 |
| **Mode** | Dark |
| **Accent** | `#d97706` (Vibrant orange) |
| **Tabs Style** | Floating (40px) |
| **Sidebar** | Accent bordered card · Right |
| **Icons** | VSCode Codicons |

---

## Visual Preview

```text
┌─────────────────────────────────────────────────────────┐
│ Acode - Cobre Industrial                            [=] │
├──────────────────────────────────┼──────────────────────┤
│ * main.ts (floating)             │ SIDEBAR (bordered-.. │
│ 1  const accent = "#d97706";     │ > src/ [VSCode Cod.. │
│ 2  const token = "#f59e0b";      │   ├─ theme.ts        │
│ 3  return render("Dark");        │   └─ terminal.ts     │
│ $_ xterm  bg:#1c1411             │ pos:right | 258px    │
├──────────────────────────────────┴──────────────────────┤
│ Quick Tools (36px): Tab  { }  ( )  ;  =  /              │
└─────────────────────────────────────────────────────────┘
```

| Surface Property | Visual Level | Spec |
| --- | --- | --- |
| **Sidebar Opacity** | `█████████░ 90%` | 90% fill |
| **Sidebar Blur** | `░░░░░░░░░░ 0%` | 0px backdrop |
| **Dialogs Opacity** | `██████████ 95%` | 4px radius |

---

## Color Palette

| Role | Hex | Tone |
| --- | --- | --- |
| Accent | `#d97706` | Vibrant orange |
| Header Background | `#241a16` | Deep charcoal |
| Tabs Bar Background | `#241a16` | Deep charcoal |
| Active Tab | `#2d201a` | Dark slate brown |
| Sidebar Background | `#241a16` | Deep charcoal |
| Editor Canvas | `#1c1411` | Deep charcoal |
| Editor Text | `#d4b8a8` | Balanced orange |
| Active Line | `#241a16` | Deep charcoal |
| Keywords | `#f59e0b` | Vibrant amber |
| Strings | `#34d399` | Balanced teal |
| Functions | `#60a5fa` | Vibrant blue |
| Numbers | `#f472b6` | Vibrant magenta |
| Variables | `#d4b8a8` | Balanced orange |
| Operators | `#9ca3af` | Soft blue |
| Types | `#fbbf24` | Vibrant amber |
| Comments | `#785c4d` | Muted orange |

```ts
// Cobre Industrial — active theme configuration
const theme = {
  mode: 'dark',
  accent: '#d97706',
  sidebar: 'bordered-card', // right, 258px
  tabs: 'floating', // 40px
  icons: 'VSCode Codicons',
};
```

---

## Header & Sidebar Toggle

- **Header height:** 46px
- **Icon:** Compact grid icon
- **Geometry:** 36px rounded button (20px icon)
- **Open state motion:** 0° rotation, 0.92x scale

## Active Files Bar

- **Style:** Floating
- **Dimensions:** 40px height · 12px text · 13px padding
- **File icons:** Visible
- **Close button:** Visible

## Sidebar Panel

- **Layout:** Accent bordered card (Right, Centered floating)
- **Dimensions:** 258px width · 12px corner radius
- **Translucency:** 90% opacity
- **Animation:** `slide` (300ms)
- **Overlay:** `dark`
- **Icon pack:** VSCode Codicons (Monochrome, 16px)
- **Tree guide lines:** Hidden
- **Border:** 1px solid

## Editor & Syntax

- **Typography:** 13px font size · 1.5 line height
- **Syntax rendering:** Clean flat tokens (no glow)

## Terminal

- **Surface:** `#1c1411` background · `#d4b8a8` text · `#d97706` cursor · `#4a3528` selection

| ANSI Slot | Normal | Bright |
| --- | --- | --- |
| Black | `#362b26` | `#785c4d` |
| Red | `#ef4444` | `#f36d6d` |
| Green | `#34d399` | `#61ddaf` |
| Yellow | `#f472b6` | `#f691c6` |
| Blue | `#f59e0b` | `#f7b341` |
| Magenta | `#60a5fa` | `#83b9fb` |
| Cyan | `#d97706` | `#e1953d` |
| White | `#b79e90` | `#e0ccc0` |

## Quick Tools Bar

- **Status:** Visible
- **Height:** 36px

## Dialogs & Elevation

- **Dialogs:** 4px corner radius · overlay `dark`
- **Dialog border:** 1px solid
- **Elevation:** `elevated` shadow applied to sidebar, dialogs
