/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['.next/**', 'node_modules/**', 'coverage/**', 'playwright-report/**'],
  rules: {
    // CSS Modules use camelCase class names.
    'selector-class-pattern': null,
    'custom-property-pattern': null,
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }],
    'declaration-property-value-no-unknown': null,
    'number-max-precision': 6,
    'no-descending-specificity': null,
  },
};

export default config;
