module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: [],
  transformIgnorePatterns: ['node_modules/(?!(react-native|@react-native|react-clone-referenced-element|immer)/)'],
  setupFiles: ['<rootDir>/jest.setup.js'],
};
