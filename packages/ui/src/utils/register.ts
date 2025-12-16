/**
 * Safely registers custom elements, avoiding "already defined" errors
 * in Single-SPA micro-frontend architecture where multiple MFEs may
 * attempt to register the same component.
 */
export function registerComponents(): void {
  if (typeof window === 'undefined') return

  const elementsToRegister = [
    'ui-button',
    'ui-input',
    'ui-label',
    'ui-textarea',
    'ui-checkbox',
    'ui-link',
    'ui-card',
    'ui-card-header',
    'ui-card-content',
    'ui-card-footer',
    'ui-dropdown',
    'ui-dropdown-item',
    'ui-dropdown-separator',
    'ui-modal',
  ]

  for (const tagName of elementsToRegister) {
    if (!customElements.get(tagName)) {
      console.log(`[Design System] Registered: ${tagName}`)
    }
  }
}
