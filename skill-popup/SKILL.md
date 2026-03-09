# Skill Popup

## Description
A reusable, highly customizable popup component built for TTS Shoptab campaigns. This skill provides a production-ready React component that follows the design system specifications.

## Version
2.0.0

## Components
- **SkillPopup**: The main popup component with support for entrance animations, multiple variants, and responsive layout.

## Design Specifications

### 1. Title Section
- **Position**: Placed outside the main green container
- **Font**: Bold, 28px, TikTok Display
- **Spacing**: Proper spacing from content below
- **Color**: White with gradient effect

### 2. Voucher Cards
- **Border Radius**: 12px (all four corners)
- **Background Color**: Light green (#e8f5e9)
- **Spacing**: 8px between cards
- **Content**: 
  - "$7.80 off" (20px, bold, #2E7D32)
  - "on orders $10" (11px, regular, rgba(0,0,0,0.65))

### 3. CTA Button
- **Text Alignment**: Horizontal and vertical center
- **Dimensions**: Full width, 48px height
- **Border Radius**: 999px (full rounded)
- **Background Gradient**: linear-gradient(90deg, #4CAF50 0%, #2E7D32 100%)
- **States**: 
  - Normal: Default gradient
  - Hover: Slightly lighter gradient
  - Active: Scale down effect (0.98x)

### 4. Bottom Section
- **Position**: Flush against bottom edge of main container
- **Content**: 
  - Timer: "Ends in" + countdown display
  - CTA Button: "Claim all"
- **Background**: Gradient fade from transparent to solid at bottom

### 5. Footer Elements
- **"Terms apply" Text**: Light gray (#999999), 12px, centered
- **Close Button**: 
  - Position: Centered below terms text
  - Shape: Circular, 30x30px
  - Background: Semi-transparent black (rgba(0,0,0,0.3))
  - Icon: White X (16x16px)
  - Hover state: Darker background

## Usage
1. Copy the `src/components/SkillPopup` directory to your project.
2. Import the styles or `tokens.ts` if needed.
3. Usage example:

```tsx
import { SkillPopup } from './SkillPopup';

<SkillPopup 
  isOpen={true} 
  onClose={handleClose} 
  title="Surprise vouchers!" 
  items={[
    { id: '1', amount: '$7.80 off', threshold: 'on orders $10', theme: 'green' },
    { id: '2', text: 'Free shipping', threshold: '$5 off on orders $10', theme: 'green' },
    { id: '3', text: '10% cashback bonus', threshold: 'on orders $10', theme: 'green' }
  ]}
  showCloseInfo={true}
/>
```

## Tags
react, popup, ui-component, tts-shoptab, shoptab-popup
