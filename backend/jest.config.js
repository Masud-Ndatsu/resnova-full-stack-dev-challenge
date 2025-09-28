module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src', '<rootDir>/tests'],
  testMatch: ['**/__tests__/**/*.test.ts', '**/?(*.)+(spec|test).ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/index.ts',
    '!src/generated/**/*',
  ],
  moduleNameMapping: {
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@services/(.*)$': '<rootDir>/src/services/$1',
    '^@repositories/(.*)$': '<rootDir>/src/repositories/$1',
    '^@interfaces/(.*)$': '<rootDir>/src/interfaces/$1',
    '^@models/(.*)$': '<rootDir>/src/models/$1',
    '^@schemas/(.*)$': '<rootDir>/src/schemas/$1',
    '^@telemetry/(.*)$': '<rootDir>/src/telemetry/$1',
    '^@telemetry$': '<rootDir>/src/telemetry/index',
  },
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
};