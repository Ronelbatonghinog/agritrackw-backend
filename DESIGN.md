---
name: AgriTrack
description: A field-green farm ledger and customer storefront with greenhouse glass, editorial type, and honest demo records.
colors:
  field-green: "#263e30"
  deep-green: "#173B32"
  primary-green: "#2c4935"
  leaf-glass: "#A9C6A0"
  warm-cream: "#f3f1e8"
  pale-glass: "#dde9e2"
  harvest-gold: "#e6ae52"
  ink: "#26392b"
  paper: "#fffef9"
  success-green: "#16A34A"
  warning-amber: "#F59E0B"
  destructive-red: "#DC2626"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(3.2rem, 7.3vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(2.25rem, 5vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.11em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary-green}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "#203a2a"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "#fffef9"
    textColor: "{colors.primary-green}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "11px 14px"
  tag:
    backgroundColor: "#e6eedb"
    textColor: "#3e623d"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: AgriTrack

## Overview

**Creative North Star: "The Glasshouse Harvest Ledger"**

AgriTrack is a warm editorial farm ledger: its public surfaces connect farm records to available produce through agricultural photography, Gloock display type, cream paper, and liquid greenhouse glass. The homepage and sign-in screens are immersive; admin and customer workspaces use the field photograph as atmosphere behind calm, high-contrast glass surfaces. Data hierarchy, labels, and scanability remain primary in every operate surface.

Dark field-green surfaces give the homepage and admin workspace authority; light cream surfaces keep customer shopping, orders, forms, and profile records readable. The system favors record-like rows and deliberate typography over interchangeable cards. Demo privacy is visible in copy and in workspace separation, and all authentication and data remain illustrative.

**Key Characteristics:**
- Field green, pale leaf glass, warm cream, and harvest gold
- Gloock for display and editorial hierarchy; Inter for product UI
- Frosted workspace and sign-in surfaces over locally bundled farm photography
- Functional glass on the live harvest ticket, navigation, and focused work areas
- Dark admin surfaces paired with light customer surfaces
- Labeled desktop tables that become stacked definition lists below 640px

## Colors

The palette is drawn from greenhouse field tones, paper, and usable status states. Green carries product identity and operational stability; warm cream prevents the customer surfaces from feeling clinically dark.

### Primary
- **Field Green**: the dominant soil-dark background for the homepage harvest area and the private admin shell.
- **Primary Green**: the default action color for customer and admin controls.
- **Deep Field Green**: the near-black-green ground used in the homepage hero and deep contrast areas.

### Secondary
- **Leaf Glass**: the soft translucent and italic display accent across greenhouse surfaces.
- **Harvest Gold**: restrained price and harvest emphasis.

### Tertiary
- **Pale Glass**: the cool divider and glass tone used in status and surface boundaries.
- **Warm Cream**: the principal customer and paper background.

### Neutral
- **Ledger Ink**: the primary body and table text on light surfaces.
- **Warm Paper**: the white-leaning background for forms and elevated cream panels.

### Named Rules
**The Glass Has a Job Rule.** Translucent surfaces group real content—navigation, a live harvest ticket, workspace records, or sign-in forms—and must keep text and controls legible over photography. Avoid isolated blur used only as decoration.

Primary cream glass panels use a 64% tint with a 12px backdrop blur; supporting surfaces use a 72% tint with a 10px blur. Photo washes stay restrained behind these surfaces so the image remains visible through the glass.

**The Demo Honesty Rule.** Availability, farm partners, and checkout copy state that data is illustrative. Private orders and account details stay within the signed-in customer context.

## Typography

**Display Font:** Gloock (with Georgia and serif fallback), licensed under SIL OFL; the license is retained at `assets/fonts/OFL.txt`.
**Body Font:** Inter (with the platform sans stack fallback).
**Label/Mono Font:** Inter for labels and tabular numerals; JetBrains Mono is configured but is not used as a shipped body or decorative display face.

**Character:** Gloock gives headlines a confident editorial voice with narrow, high-contrast forms. Inter keeps operations, labels, controls, and data direct and readable.

### Hierarchy
- **Display** (400, 51–96px responsive, 0.98 line-height, -0.04em): public homepage hero only.
- **Headline** (400, 36–48px, 1.06 line-height, -0.04em): public section headings and workspace page titles.
- **Title** (400, 24px, 1.2 line-height, -0.025em): ticket titles and compact editorial headings.
- **Body** (400, 16px, 1.75 line-height): paragraph copy and normal UI text.
- **Label** (600, 11px, 1.25 line-height, 0.11em): uppercase field and table labels, with restrained letter spacing.

### Named Rules
**The Ledger Type Rule.** Gloock owns display moments; Inter owns controls, labels, validation, and records. Do not substitute a system display face or turn monospace into decoration.

## Layout

The public homepage uses a full-width field photograph with a deep-green legibility wash, a max-width content frame around 1312–1440px, and a 1.08/0.92 split in the desktop headline-and-ticket view. The soil-dark harvest section begins at the fold and is followed by a cream transition section. Admin uses a dark glass rail and a softly frosted operations surface over the field photograph; it becomes a full-width top rail with wrapped navigation on small screens. Customer routes use the same photographic world beneath a warm light wash, a glass header, and a readable content surface. Both sign-in screens share the field backdrop and a split glass panel. The customer overview gives its lead panel a separate produce photograph.

Spacing follows a tight 4/8px base for controls and a 16/24/32/48px rhythm for sections and panels. Desktop data tables use a 680–700px minimum width and horizontal overflow, then switch to labeled `dl` rows below the `sm` breakpoint (640px). Admin nav links use `flex-wrap` on mobile and stack with the existing desktop rail at medium width. API crop previews and customer/order records use the same definition-list row pattern.

## Elevation & Depth

Depth is conveyed through tonal layering and borders, not hard block shadows. Dark greenhouse areas establish the deepest plane; cream panels and warm paper fields sit above it. Soft ambient shadows lift active tickets and selected navigation, while most cards remain flat with a border or a single tonal shift.

### Shadow Vocabulary
- **Raised Ticket** (`0 24px 70px rgba(15,35,23,.32)`): live homepage harvest ticket and major floating surfaces.
- **Soft Control** (`0 12px 30px rgba(9,24,16,.2)`): primary public calls to action.
- **Selected Navigation** (`0 8px 24px rgba(9,24,16,.14)`): active admin and customer navigation pills.

### Named Rules
**The Material Boundary Rule.** A surface is raised by glass, tonal difference, or a soft ambient shadow—not by a hard offset shadow or a decorative side bar.

## Shapes

The system uses controlled soft geometry: 8px form controls, 12px small cards and inputs, 18–24px panels, and 30px signature surfaces. Pills round navigation, tags, status, and primary actions. Borders are 1px and low contrast; circles and compact icon wells are reserved for navigation and produce markers.

## Components

### Buttons
- **Shape:** Primary and secondary actions use full-pill geometry (999px).
- **Primary:** Primary green or dark field green, warm text, 10–12px vertical by 16–20px horizontal.
- **Hover / Focus:** Darken the surface, occasionally lift 2px, and retain a 2px green or white focus outline with 2px offset.
- **Secondary / Ghost:** Warm paper or translucent green-white surfaces with a soft border and green text.

### Inputs / Fields
- **Style:** Warm paper (`#fffef9`), 12px radius, 1px pale border, 44–48px height.
- **Focus:** Green border plus a 2px, 15%-opacity green ring.
- **Error / Disabled:** Terracotta text and pale error tint; disabled controls use 55–65% opacity.

### Navigation
- **Homepage:** Slim translucent rail over the greenhouse hero, or direct text links on the dark field.
- **Admin:** Dark green desktop rail with green-tinted active pills. Under 768px, the shell becomes a top rail and nav links wrap visibly in two or more rows instead of collapsing.
- **Customer:** Light cream header with a pill navigation group above 640px and horizontal, padded links below 640px.

### Harvest Ticket
- **Character:** A 30px functional frosted glass panel that presents the live in-stock demo item and a persistent shop action.
- **Background:** 72% cream glass with 10px backdrop blur.
- **Behavior:** “View next harvest” swaps featured produce with a 360ms pane animation and respects reduced motion.

### Status Tags
- **Shape:** Pill-shaped, 11px semibold text.
- **States:** Harvested/ready uses pale green, growing uses pale gold, neutral and other states use sage gray.

### Cards / Containers
- **Corner Style:** Compact list modules use 18–22px corners; dialogs use 24px; utility panels use 12–24px as their density requires.
- **Background:** Warm paper or pale sage in light surfaces; translucent cream or white 10–15% in dark surfaces.
- **Border:** Low-contrast 1px boundaries replace nested card grids.

## Do's and Don'ts

### Do:
- **Do** use Gloock for only real display hierarchy and Inter for every control, label, and record.
- **Do** keep cream and white text contrast strong over field-green imagery.
- **Do** use 360ms ease-out pane motion for the featured harvest and disable animation duration under reduced motion.
- **Do** preserve labeled stacked rows for admin, API, and order records below 640px.
- **Do** show demo/privacy language wherever availability, checkout, or private account data appears.

### Don't:
- **Don't** place blur or glass as decoration without a specific foreground content function.
- **Don't** use equal-card grids or repeated entrance effects for public or dashboard sections.
- **Don't** use kickers or eyebrow labels above headlines; let the headline carry the hierarchy.
- **Don't** replace Gloock with a system display face or use monospace as a technical costume.
- **Don't** present stored demo values, mock authentication, or JSON Server records as live or production-secure services.
