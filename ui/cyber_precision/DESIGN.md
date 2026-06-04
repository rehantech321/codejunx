---
name: Cyber-Precision
colors:
  surface: '#0e1416'
  surface-dim: '#0e1416'
  surface-bright: '#343a3c'
  surface-container-lowest: '#090f11'
  surface-container-low: '#171d1e'
  surface-container: '#1b2122'
  surface-container-high: '#252b2d'
  surface-container-highest: '#303638'
  on-surface: '#dee3e6'
  on-surface-variant: '#bcc9cd'
  inverse-surface: '#dee3e6'
  inverse-on-surface: '#2b3133'
  outline: '#869397'
  outline-variant: '#3d494c'
  surface-tint: '#4cd7f6'
  primary: '#4cd7f6'
  on-primary: '#003640'
  primary-container: '#06b6d4'
  on-primary-container: '#00424f'
  inverse-primary: '#00687a'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#ffb873'
  on-tertiary: '#4b2800'
  tertiary-container: '#e89337'
  on-tertiary-container: '#5b3200'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#acedff'
  primary-fixed-dim: '#4cd7f6'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffdcbf'
  tertiary-fixed-dim: '#ffb873'
  on-tertiary-fixed: '#2d1600'
  on-tertiary-fixed-variant: '#6a3b00'
  background: '#0e1416'
  on-background: '#dee3e6'
  surface-variant: '#303638'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin: 32px
---

## Brand & Style

This design system is engineered to evoke the precision and forward-momentum of a high-end software laboratory. The brand personality is elite, technical, and highly sophisticated, catering to an audience that values architectural excellence and cutting-edge innovation.

The visual style is a meticulously balanced hybrid of **Minimalism** and **Glassmorphism**. It prioritizes structural clarity and high-contrast logic over decorative flair. The use of translucent layers and vibrant accents simulates a futuristic terminal interface, while maintaining the professional rigor required by a modern enterprise software house.

## Colors

The palette is anchored by deep midnight blues and slate grays to create an immersive, low-strain dark environment. This background provides the necessary contrast for the "Electric Cyan" primary accent and "Vibrant Purple" secondary accent.

- **Primary (Cyan):** Used for primary actions, success states, and data highlights.
- **Secondary (Purple):** Used for interactive hover states, secondary branding elements, and decorative gradients.
- **Surface Strategy:** Surfaces use subtle shifts in slate values to create hierarchy without relying on heavy shadows. Borders are rendered in low-opacity versions of the accent colors to give elements a "powered-on" appearance.

## Typography

The typography strategy leverages two distinct voices. **Space Grotesk** provides a technical, geometric edge for headlines and micro-copy, mimicking the aesthetics of aerospace engineering and code editors. **Inter** handles the heavy lifting for body text, ensuring maximum readability and a neutral, professional tone.

All monospaced labels and "technical accents" should use an increased letter spacing and uppercase styling to reinforce the high-tech, data-driven feel. Body text should maintain a generous line-height to ensure clarity against the dark background.

## Layout & Spacing

This design system utilizes a **12-column fluid grid** for desktop and a 4-column grid for mobile. The spacing rhythm is strictly based on a 4px baseline, ensuring all components align with mathematical precision.

Margins and gutters are generous to prevent visual clutter, reflecting a minimalist philosophy. Key content containers should utilize dynamic padding (`md` to `lg`) to create "breathing room" around dense technical information.

## Elevation & Depth

Depth is established through **Glassmorphism** and tonal layering rather than traditional drop shadows. Higher elevation levels are indicated by:
1.  **Backdrop Blur:** Applying a 12px to 20px blur to surfaces to separate them from the background.
2.  **Semi-transparency:** Surfaces use a 60% to 80% opacity fill of the surface color.
3.  **Inner Glows:** A 1px inner border (stroke) with a low-opacity cyan or white color simulates a glass edge catching light.
4.  **Tinted Shadows:** Where shadows are necessary for focus, they should be extra-diffused and tinted with the primary cyan color at very low opacity (5-10%) to maintain the "glow" aesthetic.

## Shapes

The shape language is disciplined and sharp. A **Soft (0.25rem)** roundedness is the standard, providing enough comfort to feel modern while remaining sufficiently "hard-edged" to feel industrial. 

Buttons and input fields follow this 4px standard. Decorative elements or large containers may scale up to `rounded-lg` (8px), but never into "pill" territory, as rounded corners would diminish the system's technical rigor.

## Components

### Buttons
Primary buttons feature a solid cyan fill with dark text. Secondary buttons utilize a "ghost" style with a 1px cyan border and a subtle glass blur on hover. High-tech interactions are reinforced by a 2px "glow" shadow that appears only on interaction.

### Cards
Cards are the primary vehicle for glassmorphism. They must feature a 1px border (`#FFFFFF1A`) and a backdrop filter. Titles within cards should use the `label-mono` style for a technical header feel.

### Input Fields
Inputs are dark-filled with a crisp bottom-border highlight in cyan when focused. The placeholder text should use a lower-opacity version of the body font, while user-entered text should feel prominent.

### Chips & Badges
Chips are used for tagging technologies or languages. They should be strictly rectangular or minimally rounded, using low-opacity versions of the secondary purple color to differentiate from primary actions.

### Data Visualizations
Charts and graphs should exclusively use the primary and secondary accent colors, set against the midnight background, utilizing neon-style line glows for data paths.