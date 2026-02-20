# KodNest Premium Build System

A premium B2C design system. Calm, intentional, coherent, confident. One mind, no drift.

---

## 1. Design Philosophy

- **Calm** — No visual noise. Breathing room. Purposeful restraint.
- **Intentional** — Every element has a reason. No decoration for decoration’s sake.
- **Coherent** — Same patterns everywhere. Predictable behavior and appearance.
- **Confident** — Clear hierarchy. No hedging, no hype.

**Out of scope:** Flashy, loud, playful, hackathon-style. No gradients, glassmorphism, neon colors, or animation noise.

---

## 2. Color System

Maximum **4 colors** across the entire system.

| Role        | Token              | Value     | Usage                          |
|------------|--------------------|-----------|---------------------------------|
| Background | `--color-bg`       | `#F7F6F3` | Page and surface background    |
| Primary text | `--color-text`   | `#111111` | Headings, body, primary copy    |
| Accent     | `--color-accent`   | `#8B0000` | Primary actions, key emphasis  |
| Success    | `--color-success`  | Muted green | Success states, completion   |
| Warning    | `--color-warning`  | Muted amber | Warnings, caution            |

**Note:** Success and warning are derived to stay within the 4-color constraint (muted, not saturated). Use only these; no extra palette.

---

## 3. Typography

### Headings
- **Font:** Serif. Large, confident, generous spacing.
- **Sizing:** Clear scale (e.g. 2rem, 1.5rem, 1.25rem). No random sizes.
- **Spacing:** Adequate margin below; no cramped headlines.

### Body
- **Font:** Clean sans-serif.
- **Size:** 16–18px.
- **Line height:** 1.6–1.8.
- **Measure:** Max **720px** for text blocks. Never full-width long lines.

### Rules
- No decorative or novelty fonts.
- No arbitrary font sizes. Use the defined scale only.

---

## 4. Spacing System

**Only these values:** `8px`, `16px`, `24px`, `40px`, `64px`.

| Token           | Value  |
|-----------------|--------|
| `--space-xs`    | 8px    |
| `--space-sm`    | 16px   |
| `--space-md`    | 24px   |
| `--space-lg`    | 40px   |
| `--space-xl`    | 64px   |

Never use values such as 13px, 27px, or 33px. Whitespace is part of the design.

---

## 5. Global Layout Structure

Every page follows this order, top to bottom:

1. **Top Bar**
2. **Context Header**
3. **Primary Workspace** + **Secondary Panel** (side by side)
4. **Proof Footer**

---

### 5.1 Top Bar

- **Left:** Project name (plain text or minimal lockup).
- **Center:** Progress indicator — “Step X / Y” (e.g. Step 2 / 5).
- **Right:** Status badge — one of: **Not Started** | **In Progress** | **Shipped**.

Single row. No extra decoration. Uses spacing scale.

---

### 5.2 Context Header

- **Headline:** Large serif. One line when possible.
- **Subtext:** One line. Clear purpose. No marketing hype.
- No taglines, no “awesome” or “super” language.

---

### 5.3 Primary Workspace (70% width)

- Where the main product interaction happens.
- Clean cards, predictable components.
- No crowding. Use the spacing scale.
- No heavy shadows; subtle borders only.

---

### 5.4 Secondary Panel (30% width)

- **Step explanation:** Short. What this step is and why it matters.
- **Copyable prompt box:** Monospace or clear code-style block. One-tap copy.
- **Actions (in order):**
  - Copy
  - Build in Lovable
  - It Worked
  - Error
  - Add Screenshot
- Calm styling. Same button rules as elsewhere.

---

### 5.5 Proof Footer (persistent bottom section)

Checklist style. Each item requires user proof input.

- □ UI Built  
- □ Logic Working  
- □ Test Passed  
- □ Deployed  

Always visible at bottom when applicable. Clear, scannable.

---

## 6. Component Rules

### Buttons
- **Primary:** Solid deep red (`--color-accent`). One primary per context when possible.
- **Secondary:** Outlined. Same border radius as primary.
- **Hover:** Same hover treatment everywhere (e.g. slight darkening or opacity). No bounce, no scale tricks.
- **Border radius:** One value for all buttons (e.g. 4px or 6px). Document in tokens.

### Inputs
- Clean borders. No heavy shadows.
- Clear focus state (e.g. border color change). No glow or neon.
- Use spacing scale for padding.

### Cards
- Subtle border. No drop shadows.
- Balanced padding from spacing scale (e.g. 24px).

---

## 7. Interaction Rules

- **Transitions:** 150–200ms, ease-in-out only.
- **No:** Bounce, parallax, or decorative motion.
- **Purpose:** Transitions only to clarify state change (e.g. hover, focus).

---

## 8. Error & Empty States

### Errors
- Explain **what went wrong** and **how to fix it**.
- Never blame the user. Tone: helpful, direct.

### Empty states
- Provide a **next action** (e.g. “Add your first item” with a clear CTA).
- Never feel dead or abandoned.

---

## 9. Summary

- **Colors:** 4 max. Background, text, accent, success/warning.
- **Type:** Serif headings, sans body, 16–18px, 1.6–1.8 line-height, 720px max width for text.
- **Space:** 8, 16, 24, 40, 64px only.
- **Layout:** Top Bar → Context Header → 70% Workspace + 30% Panel → Proof Footer.
- **Components:** Consistent buttons, inputs, cards. No shadows, no gradients, no glass.
- **Motion:** 150–200ms ease-in-out only.
- **Voice:** Calm, confident, coherent. One mind designed it.

---

*KodNest Premium Build System — no visual drift.*
