# Implementation Plan: CarbonGreen "Liquid Glass" Upgrade

## Goal
Upgrade CarbonGreen to the "Liquid Glass" premium aesthetic using the shared Design System.
**Current Status**: Next.js 15.5.3 (Modern).

## User Review Required
> [!IMPORTANT]
> **Workspace Check**: Please ensure you have added the `antigravity` folder to this workspace (File -> Add Folder to Workspace) so I can access the Design System files.

## Proposed Changes

### 1. Design System Integration
- [ ] **Copy/Link Assets**: Bring in `tailwind.preset.js` and `globals.css` from `antigravity/design-system`.
- [ ] **Theme Setup**: Update `tailwind.config.ts` to use the Liquid Glass preset.
- [ ] **Global Styles**: Inject the "Neon/Glass" background into `src/app/globals.css`.

### 2. Component Replacement
- [ ] **Buttons**: Replace standard buttons with `<Button variant="glass" />`.
- [ ] **Cards**: Wrap main dashboard elements in `<Card variant="glass" />`.
- [ ] **Animations**: Ensure all transitions use `framer-motion` or CSS transforms (GPU accelerated).

### 3. Performance Verification
- [ ] **Audit**: Check for layout shifts (CLS) and frame drops.
- [ ] **Fix**: Optimize any heavy `useEffect` or main-thread animations.

## Verification Plan
### Manual Verification
1.  **Visual Check**: Open `http://localhost:3000`.
2.  **Glass Effect**: Verify background blur works and neon accents are visible.
3.  **Smoothness**: Click around. Animations should be buttery smooth (60fps).
