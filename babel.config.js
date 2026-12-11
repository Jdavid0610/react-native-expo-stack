module.exports = function (api) {
  api.cache(true);
  return {
    // Path aliases (@/, @shared/, @modules/) come from tsconfig.json "paths",
    // which Expo's Metro resolves natively. The worklets/Reanimated babel
    // plugin is added automatically by babel-preset-expo.
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
  };
};
