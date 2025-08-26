import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'ionic',
  webDir: 'build',
  plugins: {
    App: {
      iosScheme: 'myapp',
      androidScheme: 'myapp'
    },
    Http: {
      "enabled": true
    }
  }
};

export default config;
