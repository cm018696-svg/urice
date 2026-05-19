# Design System Document: Editorial Etherealism

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Curator"**

This design system is built to transcend the "template" aesthetic, moving away from rigid, boxy layouts toward a fluid, editorial experience. It prioritizes the feeling of physical prestige—blending the weight of high-end print journalism with the ethereal nature of glass and light. 

To achieve this, the system leverages **intentional asymmetry**, where 3D abstract elements break the container bounds, and **high-contrast typography scales** that command attention. We do not just present information; we curate an atmosphere. The layout is inspired by the structured complexity of a luxury portfolio, utilizing overlapping layers to create a sense of depth and discovery.

---

## 2. Colors
Our palette is a sophisticated suite of pastels designed to feel "organic" rather than "synthetic." We avoid flat whites and harsh blacks in favor of tinted neutrals that provide a richer, more premium foundation.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. Boundaries must be defined solely through:
- **Background Tonal Shifts:** Placing a `surface-container-low` section against a `surface` background.
- **Soft Shadows:** Utilizing ambient lift to define edges.
- **Glassmorphism:** Using transparency to imply a boundary without a hard line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—stacked sheets of frosted glass.
- **`surface` (#faf9f6):** The canvas.
- **`surface-container-low` (#f4f4f0):** Secondary content areas or "inset" sections.
- **`surface-container-highest` (#e1e3de):** Prominent cards or modal backgrounds.
- **Layering Principle:** To highlight a card, don't outline it; place a `surface-container-lowest` (#ffffff) card on a `surface-container-low` section.

### The "Glass & Gradient" Rule
Standard flat colors feel static. To inject "soul," main CTAs and hero backgrounds should utilize subtle gradients (e.g., `primary` #6053a7 to `primary-container` #b0a2fd). For floating UI elements, apply a backdrop-blur (12px–20px) to semi-transparent surface tokens to create a "frosted" high-end tech feel.

---

## 3. Typography
The typography system relies on a high-contrast pairing of a sophisticated serif for "voice" and a geometric sans-serif for "clarity."

*   **Display & Headline (Noto Serif):** Used to establish an authoritative, editorial tone. The scale is intentionally dramatic (e.g., `display-lg` at 3.5rem) to create focal points that feel like a magazine masthead.
*   **Body & Labels (Manrope):** A clean, modern sans-serif that balances the tradition of the serif. It provides high legibility at smaller scales.

**Hierarchy as Identity:** 
- Use **Title-LG** for sub-headers to maintain a clean, rhythmic flow.
- Reserve **Display-MD** for "hero" statements that need to resonate emotionally.

---

## 4. Elevation & Depth
Depth in this system is an environmental effect, not a structural decoration.

*   **Tonal Layering:** Avoid shadows where background shifts suffice. Stacking `surface-container` tiers creates a soft, natural lift.
*   **Ambient Shadows:** For "floating" elements (like primary cards or 3D assets), use a "Whisper Shadow":
    - **Blur:** 40px - 60px
    - **Opacity:** 4% - 8%
    - **Color:** Tint the shadow with `primary-dim` or `on-surface` rather than pure black to mimic natural light refraction.
*   **The "Ghost Border" Fallback:** If a boundary is required for accessibility, use a "Ghost Border"—the `outline-variant` token at **15% opacity**. Never use a 100% opaque border.
*   **Glassmorphism Depth:** Elements using backdrop blur should be treated as the top-most layer. This allows background colors and abstract 3D shapes to bleed through, making the layout feel integrated and multi-dimensional.

---

## 5. Components

### Buttons
- **Primary:** Gradient-filled (`primary` to `primary-container`) with an extra-large corner radius (`full`). Includes a subtle whisper shadow on hover.
- **Secondary:** Glassmorphic base—semi-transparent `surface-container-lowest` with a backdrop blur and a `ghost border`.
- **Tertiary:** Purely typographic using `label-md`, featuring a soft underline that expands on hover.

### Cards
**Constraint:** Absolute prohibition of divider lines.
- Separate internal content using the **Spacing Scale** (vertical whitespace) or subtle tonal shifts in the background of the card header.
- Use `xl` (1.5rem) roundedness for a friendly, premium feel.

### Input Fields
- **Base:** `surface-container-low` with a 0.5rem (`DEFAULT`) radius. 
- **Active State:** The "Ghost Border" becomes slightly more opaque (30%), and the background shifts to `surface-bright`.
- **Error:** Utilize `error` (#a8364b) for the label text, but keep the container subtle to avoid breaking the "soft" aesthetic.

### Additional Signature Components
- **Floating 3D Orbs:** Non-interactive 3D abstract elements (lavender and mint) that sit between layers (e.g., behind a text block but in front of the background) to add kinetic energy.
- **Glass Chips:** Used for categories or tags, utilizing `secondary-container` at 40% opacity with a blur.

---

## 6. Do's and Don'ts

### Do:
- **Do** allow 3D elements and typography to overlap. This "broken grid" look is essential for the editorial feel.
- **Do** use whitespace as a functional tool. If a section feels crowded, increase the padding—never add a divider.
- **Do** ensure contrast ratios are met by using the `on-surface-variant` for secondary text rather than just lowering opacity.

### Don't:
- **Don't** use pure black (#000000) for text. Always use `on-surface` (#303330) to maintain the soft pastel harmony.
- **Don't** use standard "drop shadows" with small blur radii. It makes the design look like a 2010s mobile app.
- **Don't** align everything to a rigid center. Use the layout structure to "dance" across the page, placing elements in a staggered, intentional flow.