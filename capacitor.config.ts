import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // 출시 전 개발자 계정과 앱 이름을 확정한 뒤 최종 식별자를 확정할 것.
  appId: 'com.bugangmyeon.app',
  appName: '부강면',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#fbf1df',
  ios: {
    contentInset: 'automatic'
  },
  android: {
    allowMixedContent: false
  }
};

export default config;
