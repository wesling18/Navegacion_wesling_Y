module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // ¡Asegúrate de que la línea 'react-native-reanimated/plugin' NO esté aquí!
  };
};