// src/styles/design-tokens.ts
export const colors = {
    // Primary brand colors - Blue accent for actions
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#2563EB',  // Primary action color - matches Notion-style blue
      600: '#1d4ed8',
      700: '#1e40af',
      800: '#1e3a8a',
      900: '#1e293b',
    },
    
    // Neutral grays - Notion-inspired palette
    gray: {
      50: '#FAFAFA',   // Background
      100: '#F3F4F6',  // Muted background
      200: '#E5E7EB',  // Border
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6B7280',  // Secondary text
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',  // Primary text
    },
    
    // Semantic status colors - Subtle and refined
    status: {
      new: {
        bg: '#EFF6FF',
        text: '#1E40AF',
        border: '#BFDBFE',
      },
      assigned: {
        bg: '#F5F3FF',
        text: '#6B21A8',
        border: '#DDD6FE',
      },
      inProgress: {
        bg: '#FEF3C7',
        text: '#92400E',
        border: '#FDE68A',
      },
      resolved: {
        bg: '#ECFDF5',
        text: '#047857',
        border: '#A7F3D0',
      },
      closed: {
        bg: '#F3F4F6',
        text: '#374151',
        border: '#D1D5DB',
      },
    },
    
    // Semantic priority colors - Minimal and clear
    priority: {
      high: {
        bg: '#FEF2F2',
        text: '#DC2626',
        border: '#FECACA',
      },
      medium: {
        bg: '#FFF7ED',
        text: '#EA580C',
        border: '#FED7AA',
      },
      low: {
        bg: '#F0FDF4',
        text: '#16A34A',
        border: '#BBF7D0',
      },
    },
  };
  
  export const shadows = {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',  // Minimal shadow
    md: '0 2px 4px 0 rgba(0, 0, 0, 0.06)',  // Subtle card shadow
    lg: '0 4px 6px -1px rgba(0, 0, 0, 0.08)',  // Slightly elevated
    xl: '0 8px 16px -4px rgba(0, 0, 0, 0.1)',  // Modal/dropdown shadow
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.03)',
    outline: '0 0 0 3px rgba(37, 99, 235, 0.1)',  // Blue focus ring
    none: 'none',
  };
  
  export const spacing = {
    0: '0',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    32: '8rem',
    40: '10rem',
    48: '12rem',
    56: '14rem',
    64: '16rem',
    72: '18rem',
    80: '20rem',
  };
  
  export const borderRadius = {
    none: '0',
    sm: '0.125rem',
    DEFAULT: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  };
  
  export const typography = {
    fontFamily: {
      sans: 'var(--font-geist-sans), Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: 'var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    fontSize: {
      xs: '0.75rem',      // 12px - Meta text
      sm: '0.875rem',     // 14px - Body text
      base: '1rem',       // 16px - Section titles
      lg: '1.125rem',     // 18px
      xl: '1.25rem',      // 20px
      '2xl': '1.5rem',    // 24px - Page titles
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.6',     // Optimal for body text
    },
    letterSpacing: {
      tight: '-0.025em',
      normal: '0',
      wide: '0.025em',
    },
  };
  
  export const transitions = {
    timing: {
      fast: '100ms',      // Quick interactions
      normal: '150ms',    // Standard transitions
      slow: '200ms',      // Smooth animations
    },
    easing: {
      DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',  // Ease-in-out
      out: 'cubic-bezier(0, 0, 0.2, 1)',         // Ease-out
    },
  };
  
  // src/styles/global.css additions
 
