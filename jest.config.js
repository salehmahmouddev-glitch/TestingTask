/** @type {import('jest').Config} */
module.exports = {
  projects: [
    {
      displayName: 'unit',
      preset: 'ts-jest',
      testEnvironment: 'node',
      testMatch: [
        '<rootDir>/src/utils/**/*.test.ts',
        '<rootDir>/src/patterns/**/*.test.ts',
      ],
      globals: {
        'ts-jest': { tsconfig: './tsconfig.json' },
      },
    },
    {
      displayName: 'ui',
      transform: {
        '^.+\\.(ts|tsx|js|jsx)$': 'babel-jest',
      },
      testEnvironment: 'jsdom',
      testMatch: ['<rootDir>/src/components/**/*.test.tsx'],
      setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
    },
  ],
};
