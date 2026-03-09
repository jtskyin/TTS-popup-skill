# Skill Popup Component

A reusable, highly customizable popup component built for TTS Shoptab campaigns. This component implements the design system specifications including layout, typography, spacing, and animations.

## Features

-   **Responsive Design**: Adapts to various screen sizes, centered layout.
-   **Themable**: Uses CSS variables for easy customization.
-   **Variants**: Supports `default` and `full-bg` modes out of the box.
-   **Interactive**: Entrance animations, auto-close timer, and customizable CTA.

## Usage

### Installation

Ensure you have the component files in your project.

```bash
npm install
npm run dev
```

### Basic Example

```tsx
import { SkillPopup } from './components/SkillPopup';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Popup</button>
      
      <SkillPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Surprise vouchers!"
        items={[
          { id: '1', text: 'Free shipping' },
          { id: '2', text: '$5.00 off' }
        ]}
        onCtaClick={() => console.log('Claimed')}
      />
    </>
  );
}
```

## Props API

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | `false` | Controls visibility |
| `onClose` | `() => void` | required | Callback when closed |
| `variant` | `'default' \| 'full-bg'` | `'default'` | Visual style variant |
| `title` | `string` | `'Surprise vouchers!'` | Header title |
| `subtitle` | `string` | `undefined` | Optional subtitle |
| `items` | `VoucherItem[]` | `[]` | List of voucher items |
| `ctaText` | `string` | `'Claim All'` | Button text |
| `onCtaClick` | `() => void` | `undefined` | Button click handler |
| `autoClose` | `number` | `undefined` | Auto-close delay in ms |

## Design Tokens

The component uses a centralized token system defined in `src/styles/tokens.ts`. 

Key tokens:
-   `--color-primaryGradient`: Main CTA and header background.
-   --color-secondaryGradient`: Alternative gradient.
-   `--font-size-header`: 24px default.

To customize globally, override these CSS variables in your root stylesheet or modify `tokens.ts`.

## Automation

A script is provided to sync tokens from Figma (mock implementation):

```bash
node scripts/sync-figma.js
```
