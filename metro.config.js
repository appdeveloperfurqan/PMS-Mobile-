const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
// Get the default configuration
const defaultConfig = getDefaultConfig(__dirname);

// Modify assetExts and sourceExts to support .svg
defaultConfig.resolver.assetExts = defaultConfig.resolver.assetExts.filter(ext => ext !== 'svg');
defaultConfig.resolver.sourceExts.push('svg');

// Add the transformer for SVG
defaultConfig.transformer = {
    ...defaultConfig.transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
};

module.exports = mergeConfig(defaultConfig, {});

