import 'dotenv/config';
import appConfig from './app.json';

export default ({ config }) => ({
  ...appConfig.expo,
  extra: {
    ...appConfig.expo.extra,
    EXPO_URL: process.env.EXPO_URL
  },
});
