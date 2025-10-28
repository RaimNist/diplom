module.exports = {
  extends: [
    
        /* Плагин для CSS-модулей */
    "plugin:postcss-modules/recommended",
  ],

  rules: {
    
        /* Ошибка для классов, которые не определены */
    "postcss-modules/no-undef-class": "error",
    
        /* Ошибка для классов, которые не используются */
    "postcss-modules/no-unused-class": "warn",
  },

  settings: {
    "postcss-modules": {

            /* Обрабатываем только файлы модулей */
      include: "**/*.module.(css|scss)",
      exclude: "**/node_modules/**/*",
    },
  },
}; 