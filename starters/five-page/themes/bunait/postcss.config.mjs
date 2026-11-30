import presetEnv from 'postcss-preset-env';
import reporter from 'postcss-reporter';

const isDev = process.env.HUGO_ENVIRONMENT === 'development';

export default {
  plugins: [
    presetEnv,
    reporter
  ],
  map: isDev ? { inline: true } : false
};
