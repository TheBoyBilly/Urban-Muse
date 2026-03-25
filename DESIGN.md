```markdown
# Design System Strategy: The Editorial Monolith

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Atelier."** 

This system rejects the "templated" look of modern e-commerce in favor of a high-end editorial experience. We are not building a store; we are curating a gallery. The aesthetic balances the architectural weight of Charcoal Black with the airy, expansive nature of Off-White. 

To achieve "Urban Sophistication," we break the traditional rigid grid. We utilize **intentional asymmetry**, where images and text blocks overlap, and **extreme typographic scale** to create a sense of rhythm and prestige. This system prioritizes negative space as a luxury material, ensuring every element has the "room to breathe" expected of a premium fashion house.

---

## 2. Colors & Tonal Depth
Our palette is a study in high-contrast restraint. The interaction between deep charcols and warm off-whites creates a sophisticated vibration, punctuated by the metallic warmth of Copper.

### Color Roles
*   **Primary (#010101):** Used for "The Ink"—high-impact typography and core structural elements.
*   **Secondary (#8C4F10):** Our "Copper" accent. This is used sparingly for call-to-actions (CTAs) and critical focus points to ensure they feel like jewelry, not plastic.
*   **Surface Hierarchy:** We utilize `surface-container-lowest` (#ffffff) to `surface-container-highest` (#e2e2e2) to define importance.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. Structural boundaries must be defined solely through background color shifts. For instance, a product description in `surface-container-low` should sit directly against a `surface` background. The change in tone is the boundary.

### Signature Textures & Glass
To avoid a flat, "out-of-the-box" feel:
*   **Glassmorphism:** For navigation bars or floating quick-buy panels, use `surface-container-lowest` at 80% opacity with a `24px` backdrop-blur. This allows the editorial photography to bleed through the UI, softening the interface.
*   **Tonal Gradients:** For primary buttons, use a subtle radial gradient from `primary` to `primary-container`. This adds a "weighted" feel to the button, mimicking the sheen of high-end fabric or leather.

---

## 3. Typography
The typography is the voice of the brand. We pair the authoritative, high-contrast **Newsreader** (Serif) with the functional, modern **Manrope** (Sans-Serif).

*   **Display (Newsreader):** Set with a `-2%` letter-spacing. These are your headlines. They should be large, unapologetic, and often positioned with asymmetrical offsets to create an editorial "magazine" feel.
*   **Body (Manrope):** Set with `+3%` letter-spacing. This ensures readability while maintaining a premium, "architectural" feel in the fine print.
*   **Labels (Manrope):** Always Uppercase with `+10%` letter-spacing. This transforms functional text into a decorative element.

---

## 4. Elevation & Depth
In this system, depth is organic, not artificial. We mimic the layering of fine stationery.

*   **The Layering Principle:** Stacking surface tiers creates a soft, natural lift. Place a `surface-container-lowest` card on a `surface-container-low` section. The subtle delta in hex code provides enough visual friction to denote a new layer without the "clutter" of a shadow.
*   **Ambient Shadows:** If a floating element (like a modal) requires a shadow, it must be "Atmospheric." Use a 40px blur at 4% opacity, using a tinted `on-surface` color. It should feel like a soft glow of darkness, not a drop shadow.
*   **The "Ghost Border" Fallback:** If a border is legally or functionally required, use the `outline-variant` token at **15% opacity**. It should be felt rather than seen.

---

## 5. Components

### Buttons
*   **Primary:** `primary` background, `on-primary` text. Sharp `0px` corners. No borders. Transition to `secondary` (Copper) on hover to signal luxury.
*   **Tertiary:** `surface` background with a `secondary` text link. Underlined with a 1px offset line that only spans the width of the text.

### Input Fields
*   **Styling:** Forgo the box. Use a "Bottom-Line Only" approach or a subtle `surface-container-high` background. 
*   **States:** On focus, the bottom line transitions from `outline-variant` to `secondary` (Copper).

### Cards & Lists
*   **Forbid Dividers:** Horizontal lines are banned. Use `spacing-8` (2.75rem) to separate list items. Use background color shifts (`surface-container-low`) to group related content.
*   **Imagery:** All product cards should feature a 2:3 aspect ratio (Portrait) to mimic fashion photography standards.

### Signature Component: The "Curated Detail" Chip
*   Small, `label-sm` text elements used for "Limited Edition" or "New Arrival." These use `secondary-container` backgrounds with `on-secondary-container` text. They must have `0px` border-radius to maintain the "Traditional Elegance" architectural theme.

---

## 6. Do's and Don'ts

### Do
*   **Embrace Asymmetry:** Let text overlap images by `spacing-4`.
*   **Use Copper as a Scalpel:** Use the Copper accent (`secondary`) only for the most important actions. Overuse devalues the brand.
*   **Maximize White Space:** If a layout feels "busy," increase the padding to the next tier in the Spacing Scale (e.g., move from `spacing-12` to `spacing-16`).

### Don't
*   **No Rounded Corners:** `0px` is the absolute rule. Rounded corners break the "Traditional Elegance" and feel too "Tech."
*   **No Heavy Shadows:** Never use standard CSS box-shadows. Stick to Tonal Layering.
*   **No Standard Grids:** Avoid placing 3 or 4 items in a perfect row. Try a 2-column split with one image larger than the other to create visual tension.

---

## 7. Spacing Scale
Precision is luxury. All spacing must follow the defined scale to ensure a rhythmic cadence across the experience.
*   **Micro-interactions:** Use `spacing-1` to `3`.
*   **Section Breaks:** Use `spacing-16` (5.5rem) or `spacing-20` (7rem). Large gaps are a sign of brand confidence.