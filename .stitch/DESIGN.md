# Design System Strategy: The Luminous Layer

## 1. Overview & Creative North Star: "The Digital Curator"
This design system is built upon the concept of **The Digital Curator**. We are moving away from the "flat web" and into a space that feels tactile, architectural, and deeply intentional. This is not a collection of boxes on a screen; it is a series of illuminated glass panes floating in a sophisticated, deep-space environment.

To achieve a "High-End Editorial" feel, we reject the standard rigid grid in favor of **Intentional Asymmetry**. By utilizing generous whitespace and overlapping glass elements, we create a sense of motion and depth. The "Nexus" is where technology meets human intuition—the interface should feel like it is reacting to the user’s presence through soft glows and subtle tonal shifts.

---

## 2. Colors & Atmospheric Depth
Our palette is rooted in a deep navy foundation, accented by the electric pulse of Indigo and Violet.

### The "No-Line" Rule
**Borders are a relic of the past.** In this system, 1px solid lines for sectioning are strictly prohibited. Boundaries must be defined through:
*   **Tonal Transitions:** Shifting from `surface` to `surface-container-low`.
*   **Shadow Definition:** Using soft glows to imply an edge.
*   **Glass Refraction:** Using `backdrop-filter: blur(12px)` to distinguish a foreground element from the background.

### Surface Hierarchy & Nesting
We treat the UI as a physical stack. The closer an object is to the user, the "lighter" its container becomes:
1.  **Base Layer:** `surface` (#060e20) – The infinite canvas.
2.  **Sectional Layer:** `surface-container-low` (#091328) – For grouping related content blocks.
3.  **Interactive Layer:** `surface-container-highest` (#192540) – For cards and elevated components.
4.  **Floating Layer:** Glassmorphism utilizing `surface_variant` at 60% opacity with a heavy blur.

### The "Glass & Gradient" Rule
Primary actions must never be flat. Use a linear gradient (`primary` to `secondary`) at a 135-degree angle. This "Signature Texture" provides a tactile "soul" to buttons and hero accents that static hex codes cannot replicate.

---

## 3. Typography: The Editorial Voice
We pair the technical precision of **Inter** with the geometric character of **Manrope**.

*   **Display (Manrope):** Massive, bold, and unapologetic. Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) for hero headlines to establish authority.
*   **Body (Inter):** High legibility. `body-lg` (1rem) is our workhorse. Ensure a line-height of 1.6 for maximum breathability.
*   **Label (Inter):** Used for metadata and overlines. Always uppercase with +0.05em tracking to create a "premium tag" aesthetic.

The hierarchy is designed to guide the eye like a high-end magazine—leading with a bold statement and supporting it with clean, functional prose.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "dirty" for this system. We use **Ambient Radiance**.

*   **The Layering Principle:** To lift a card, place a `surface-container-highest` element inside a `surface-container-low` area. The contrast creates a natural "step" without visual clutter.
*   **Ambient Shadows:** For floating glass elements, use a shadow with a 40px-60px blur, 0% spread, and 6% opacity. The shadow color must be derived from `on_surface` (a deep blue-tinted shadow), never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use `outline_variant` at 15% opacity. It should feel like a faint reflection on the edge of a lens, not a drawn line.
*   **Glassmorphism:** Apply `backdrop-filter: blur(16px)` to all navigation bars and modal overlays. This "frosting" allows the vibrant primary gradients to bleed through softly, keeping the user anchored in the environment.

---

## 5. Components

### Buttons
*   **Primary:** Gradient (`primary` to `secondary`), 16px radius, bold `label-md` text. On hover, increase the "glow" via a soft outer shadow of the same color.
*   **Secondary:** Glass-based. `surface_variant` at 40% opacity with a `ghost-border`. 
*   **Tertiary:** No background. `primary` text weight 600, with a subtle underline that expands from center on hover.

### Input Fields
*   **Styling:** Forgo the box. Use a `surface-container-low` background with a 16px top-radius and a bottom-weighted `outline_variant` (2px).
*   **Focus State:** The bottom border transitions into the `primary` gradient, and the background glows slightly.

### Cards & Lists
*   **The "No-Divider" Mandate:** Lists must never use horizontal lines. Separate list items using 12px of vertical `surface-container` spacing or alternating subtle tonal shifts.
*   **Cards:** Use `lg` (1rem / 16px) corner radius. Content should be padded by at least 32px (4x on the spacing scale) to ensure an elite, "un-cramped" feel.

### Specialized Component: The "Nexus Glow"
A decorative component used behind hero images or key CTA sections. A large, blurred radial gradient using `primary_dim` at 20% opacity. This creates a "halo" effect that draws the eye without interfering with content.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical margins (e.g., a wider left margin for headlines) to create an editorial flow.
*   **Do** embrace the depth. Nest `surface-container-high` inside `surface-container-low` to create a "recessed" or "elevated" feel.
*   **Do** use the 16px (`xl`) radius for all major containers to maintain the tactile, SaaS-like softness.

### Don’t:
*   **Don’t** use pure black (#000000) for shadows or text. It breaks the "deep navy" atmospheric immersion.
*   **Don’t** use 1px solid borders. If the design feels "messy," use more whitespace or a tonal background shift instead of adding a line.
*   **Don’t** use standard "blue" links. All interactive elements must leverage the Indigo-to-Violet `primary` scale.
*   **Don’t** crowd the interface. If you think there is enough padding, add 8px more. Premium design requires "breathing room."
