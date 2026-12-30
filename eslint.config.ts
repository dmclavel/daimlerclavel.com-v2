import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

const EXPORTED_FUNCTION = `:matches(${[
  'ExportDefaultDeclaration',
  "ExportNamedDeclaration[declaration.type='FunctionDeclaration']",
  "ExportNamedDeclaration[declaration.declarations.0.init.type='ArrowFunctionExpression']",
].join(', ')})`;

export default defineConfig(
  globalIgnores([
    'dist',
    'reference',
    'context',
    'test-results',
    'playwright-report',
  ]),
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  reactHooks.configs.flat.recommended,
  jsxA11y.flatConfigs.strict,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // The type rules in docs/code.md. No exceptions, including in tests.
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-expect-error': true, 'ts-ignore': true, 'ts-nocheck': true },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      // One responsibility per file, and the apostrophe rule, in docs/code.md.
      'max-lines': [
        'error',
        { max: 150, skipBlankLines: true, skipComments: true },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: `${EXPORTED_FUNCTION} ~ ${EXPORTED_FUNCTION}`,
          message: 'Export one function per file. Move this one to its own.',
        },
        {
          selector: 'JSXText[raw=/[\'"\\u2018\\u2019\\u201c\\u201d]/]',
          message: 'Use &rsquo;, &ldquo; or &rdquo; in JSX text.',
        },
        {
          selector:
            ':matches(Literal[raw=/[\\u2018\\u2019\\u201c\\u201d]/], TemplateElement[value.raw=/[\\u2018\\u2019\\u201c\\u201d]/])',
          message: 'Use \\u2019, \\u201c or \\u201d in strings.',
        },
      ],
    },
  }
);
