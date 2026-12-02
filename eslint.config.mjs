import nextVitals from 'eslint-config-next/core-web-vitals'
import tseslint from 'typescript-eslint'

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts', 'prisma/migrations/**'] },
  ...nextVitals,
  ...tseslint.configs.strict,
  {
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      'no-console': 'error',
    },
  },
  {
    // Directional utilities break RTL; logical ones (ms-, me-, ps-, pe-, start-, end-) are required.
    files: ['app/**/*.tsx', 'components/**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'Literal[value=/(^|[\s"\'`:])-?(ml|mr|pl|pr|left|right)-[0-9\[]|(^|[\s"\'`:])text-(left|right)(\s|$|["\'`])/]',
          message:
            'Use logical properties (ms-, me-, ps-, pe-, start-, end-, text-start, text-end).',
        },
      ],
    },
  },
]

export default config
