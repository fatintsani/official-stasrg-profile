# CoE STAS-RG — Official Design System & UI Specification

> **Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG)**  
> *Faculty of Applied Sciences, Telkom University*  
> **Version**: 5.0 (Modern Dark Soft UI / Neumorphism-Inspired System)

---

## 🎨 Official Semantic 5-Color Palette

| Semantic Token | Hex Code | Color Name | Role / Usage |
| :--- | :--- | :--- | :--- |
| **`primary`** | **`#0AB600`** | Vibrant Brand Green | Primary main brand color, CTA buttons, active pills, logo highlights, badges |
| **`secondary`** | **`#166000`** | Dark Forest Green | Secondary brand color, button active states, deep green accents |
| **`third`** | **`#416442`** | Sage / Olive Green | Accent borders, subtitle text, outline borders, card strokes, muted metadata |
| **`light`** | **`#FFFFFF`** | Pure White | Light mode canvas, card surfaces, pure white typography on dark, vector emblem |
| **`dark`** | **`#000000`** | Pure Black | Dark mode canvas, dark mode surfaces, high-contrast headings, dark background |

---

## 🔘 Modern Dark Soft UI / Neumorphic Button System

The STAS-RG button design is inspired by contemporary SaaS and Modern Dark Soft UI aesthetics: soft tactile depth, crisp 1px fine borders, subtle top-rim inset light catchers, and fixed shadow spreads.

### 1. Key Design & Interaction Rules
1. **Thin 1px Subtle Borders**: All buttons utilize a fine `1px` border (`rgba(255, 255, 255, 0.22)` on primary, `rgba(255, 255, 255, 0.08)` on dark) to define sharp perimeter contrast without heavy outlines.
2. **Top-Rim Inset Highlight**: Tactile glass-edge light reflection rendered via `inset 0 1px 0 rgba(255, 255, 255, 0.35)`.
3. **Fixed Shadow on Hover (No Shadow Expansion)**:
   - **Crucial Rule**: On hover, the `box-shadow` **must remain constant** (do not enlarge or bloom shadow spread/blur).
   - Hover interactivity is expressed through smooth micro-elevation (`translateY(-1px)`) and subtle surface brightness transition (`#0AB600` → `#0EB804` or `#181D24` → `#222832`).
4. **Physical Inset Press Active State**: On click/active, buttons depress tactilely using `scale(0.98)` and inner shadow `inset 0 2px 4px rgba(0, 0, 0, 0.35)`.

---

### 2. Button Variant Class Matrix

| Variant Class | Usage Target | Dimensions & Typography | Base Styling | Hover Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **`.btn-card-primary`** | Action buttons inside cards (*Publication, Research, News, Events*) | `padding: 0.45rem 1rem;`<br>`font-size: 0.75rem (text-xs);`<br>`font-weight: 700;`<br>`rounded-full;` | `bg-[#0AB600]; text-white;`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 2px 5px rgba(0,0,0,0.2);`<br>`border: 1px solid rgba(255,255,255,0.22);` | `bg-[#0EB804];`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-card-dark`** | Dark mode card buttons & secondary actions | `padding: 0.45rem 1rem;`<br>`font-size: 0.75rem (text-xs);`<br>`font-weight: 600;`<br>`rounded-full;` | `bg-[#181D24]; text-[#F1F5F9];`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 2px 5px rgba(0,0,0,0.25);`<br>`border: 1px solid rgba(255,255,255,0.08);` | `bg-[#222832]; text-white;`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-card-outline`** | Secondary DOI / links inside cards | `padding: 0.45rem 1rem;`<br>`font-size: 0.75rem (text-xs);`<br>`font-weight: 600;`<br>`rounded-full;` | `bg-slate-50 dark:bg-[#12171E];`<br>`border: 1px solid rgba(0,0,0,0.08) dark:rgba(255,255,255,0.08);`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 4px rgba(0,0,0,0.04);` | `border-color: #0AB600; text-[#0AB600];`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-soft-primary`** | Main Hero CTAs & Section Explore buttons | `padding: 0.65rem 1.35rem;`<br>`font-size: 0.8125rem;`<br>`font-weight: 700;`<br>`rounded-full;` | `bg-[#0AB600]; text-white;`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 2px 5px rgba(0,0,0,0.2);` | `bg-[#0EB804];`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-soft-dark`** | Hero secondary dark pill buttons | `padding: 0.65rem 1.35rem;`<br>`font-size: 0.8125rem;`<br>`font-weight: 600;`<br>`rounded-full;` | `bg-[#181D24]; text-[#F1F5F9];`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 2px 5px rgba(0,0,0,0.3);` | `bg-[#222832]; text-white;`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-soft-primary-2xl`** | Detail page hero primary action buttons & sidebar CTAs | `padding: 0.75rem 1.25rem;`<br>`font-size: 0.8125rem;`<br>`font-weight: 700;`<br>`rounded-2xl / rounded-xl;` | `bg-[#0AB600]; text-white;`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 2px 5px rgba(0,0,0,0.2);`<br>`border: 1px solid rgba(255,255,255,0.22);` | `bg-[#0EB804];`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-soft-dark-2xl`** | Detail page hero secondary & dark action buttons | `padding: 0.75rem 1.25rem;`<br>`font-size: 0.8125rem;`<br>`font-weight: 600;`<br>`rounded-2xl / rounded-xl;` | `bg-[#181D24]; text-[#F1F5F9];`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 2px 5px rgba(0,0,0,0.3);`<br>`border: 1px solid rgba(255,255,255,0.08);` | `bg-[#222832]; text-white;`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-soft-light-pill`** | High-contrast white tactile pill buttons (NARA triggers) | `padding: 0.75rem 1.25rem;`<br>`font-size: 0.75rem;`<br>`font-weight: 700;`<br>`rounded-full;` | `bg-[#FFFFFF]; text-[#0AB600];`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,1), 0 2px 5px rgba(0,0,0,0.12);`<br>`border: 1px solid rgba(0,0,0,0.06);` | `bg-[#F8FAFC];`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-soft-submit`** | Form submission buttons (Proposal, Contact, Auth) | `padding: 0.75rem 1.5rem;`<br>`font-size: 0.75rem / 0.875rem;`<br>`font-weight: 700;`<br>`rounded-xl;` | `bg-[#0AB600]; text-white;`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.3), 0 2px 6px rgba(10,182,0,0.28);`<br>`border: 1px solid rgba(255,255,255,0.2);` | `bg-[#0EB804];`<br>**Shadow remains constant**;<br>`translateY(-1px);` |
| **`.btn-soft-icon`** | Round toolbar action icons (Copy, Share, Nara) | `width: 2.5rem; height: 2.5rem;`<br>`rounded-full;` | `bg-[#181D24]; text-[#E2E8F0];`<br>`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 2px 5px rgba(0,0,0,0.3);` | `bg-[#222832]; text-white;`<br>**Shadow remains constant**;<br>`translateY(-1px);` |

---

## 🛡️ Core Visual Principles

1. **Strict 5-Color Restriction**: No extraneous shades outside the 5 defined tokens (`#0AB600`, `#166000`, `#416442`, `#FFFFFF`, `#000000`).
2. **Modern Dark Soft UI Shadows**: Replaced flat zero-shadows with restrained, tactile neumorphic highlights and compact ambient occlusion (`0 2px 5px`).
3. **Pure Vector Graphics & Icons**: Font Awesome SVG icons and vector illustrations with lossless rendering.
4. **Concentric Circular Line Borders**: Decorative concentric SVG ring lines embedded into all Hero Banners across every page to provide modern futuristic structure without visual clutter.
5. **Asymmetric Rounded Containers**: Contemporary SaaS oversized radius sections (`rounded-bl-[140px]`, `rounded-tr-[80px]`, `rounded-3xl`).
6. **No Scrollbars**: Hidden scrollbars on all browsers (`scrollbar-width: none`, `-ms-overflow-style: none`, `::-webkit-scrollbar { display: none }`).
