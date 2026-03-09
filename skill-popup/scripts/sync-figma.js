import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const FIGMA_FILE_KEY = process.env.FIGMA_FILE_KEY || 'YOUR_FILE_KEY';
const FIGMA_ACCESS_TOKEN = process.env.FIGMA_ACCESS_TOKEN || 'YOUR_ACCESS_TOKEN';
const OUTPUT_PATH = path.resolve(__dirname, '../src/styles/tokens.ts');

/**
 * Mock function to simulate fetching tokens from Figma API
 * In a real scenario, this would use the Figma REST API to get local variables or styles.
 * API Endpoint: https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/variables/local
 */
async function fetchFigmaTokens() {
  console.log('🔄 Connecting to Figma API...');
  
  // Simulated delay
  await new Promise(resolve => setTimeout(resolve, 500));

  console.log('📦 Fetching design tokens...');
  
  // Mock data structure matching our tokens.ts
  const mockTokens = {
    colors: {
      primaryGradient: 'linear-gradient(90deg, #FF7E5F 0%, #FE3A82 100%)',
      secondaryGradient: 'linear-gradient(90deg, #42E695 0%, #3BB2B8 100%)',
      bgOverlay: 'rgba(0, 0, 0, 0.7)',
      textPrimary: '#FFFFFF',
      textSecondary: '#333333',
      textTertiary: '#999999',
      success: '#42E695',
      error: '#FF4D4F',
      white: '#FFFFFF',
      surface: '#FFFFFF',
    },
    typography: {
      header: { size: '24px', weight: 700 },
      subheader: { size: '18px', weight: 600 },
      body: { size: '14px', weight: 400 },
      caption: { size: '12px', weight: 400 },
      cta: { size: '16px', weight: 600 },
    },
    spacing: {
      xs: '4px',
      s: '8px',
      m: '12px',
      l: '16px',
      xl: '24px',
      xxl: '32px',
    },
    radius: {
      s: '8px',
      m: '12px',
      l: '16px',
      full: '999px',
    },
    shadows: {
      card: '0 10px 30px rgba(0, 0, 0, 0.15)', // Softer shadow for paper feel
      button: '0 4px 12px rgba(254, 58, 130, 0.3)',
    },
    animation: {
      entrance: 'cubic-bezier(0.175, 0.885, 0.32, 1.275) 350ms', // Bouncy effect
      exit: 'ease-in 200ms',
    },
    layout: {
      maxWidth: '360px',
      safeAreaBottom: 'env(safe-area-inset-bottom, 20px)',
    },
  };

  return mockTokens;
}

/**
 * Generates TypeScript content
 */
function generateTSContent(tokens) {
  const interfaceDefinition = `export interface DesignTokens {
  colors: {
    primaryGradient: string;
    secondaryGradient: string;
    bgOverlay: string;
    textPrimary: string;
    textSecondary: string;
    textTertiary: string;
    success: string;
    error: string;
    white: string;
    surface: string;
  };
  typography: {
    header: { size: string; weight: number };
    subheader: { size: string; weight: number };
    body: { size: string; weight: number };
    caption: { size: string; weight: number };
    cta: { size: string; weight: number };
  };
  spacing: {
    xs: string;
    s: string;
    m: string;
    l: string;
    xl: string;
    xxl: string;
  };
  radius: {
    s: string;
    m: string;
    l: string;
    full: string;
  };
  shadows: {
    card: string;
    button: string;
  };
  animation: {
    entrance: string;
    exit: string;
  };
  layout: {
    maxWidth: string;
    safeAreaBottom: string;
  };
}`;

  const tokenObject = `export const tokens: DesignTokens = ${JSON.stringify(tokens, null, 2)};`;

  const helperFunction = `
// Helper to inject tokens as CSS variables
export const injectGlobalStyles = () => {
  const root = document.documentElement;
  
  Object.entries(tokens.colors).forEach(([key, value]) => {
    root.style.setProperty(\`--color-\${key}\`, value);
  });
  
  Object.entries(tokens.spacing).forEach(([key, value]) => {
    root.style.setProperty(\`--spacing-\${key}\`, value);
  });
  
  Object.entries(tokens.radius).forEach(([key, value]) => {
    root.style.setProperty(\`--radius-\${key}\`, value);
  });

  Object.entries(tokens.shadows).forEach(([key, value]) => {
    root.style.setProperty(\`--shadow-\${key}\`, value);
  });

  // Typography helpers
  Object.entries(tokens.typography).forEach(([key, value]) => {
    root.style.setProperty(\`--font-size-\${key}\`, value.size);
    root.style.setProperty(\`--font-weight-\${key}\`, String(value.weight));
  });
};`;

  return `${interfaceDefinition}\n\n${tokenObject}\n${helperFunction}\n`;
}

async function main() {
  try {
    if (!FIGMA_ACCESS_TOKEN || FIGMA_ACCESS_TOKEN === 'YOUR_ACCESS_TOKEN') {
      console.warn('⚠️  FIGMA_ACCESS_TOKEN is not set. Using mock data.');
    }

    const tokens = await fetchFigmaTokens();
    
    // Generate TypeScript content
    const fileContent = generateTSContent(tokens);
    
    // Write tokens.ts
    fs.writeFileSync(OUTPUT_PATH, fileContent);
    console.log(`✅ Tokens written to ${OUTPUT_PATH}`);

  } catch (error) {
    console.error('❌ Error syncing tokens:', error);
    process.exit(1);
  }
}

main();
