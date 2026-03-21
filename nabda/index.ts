import { registerRootComponent } from 'expo';
import { Platform } from 'react-native';

import App from './App';

// On web, the flex chain needs explicit bounded heights so ScrollView can scroll.
// Without this, every flex:1 container expands to content height = no scroll.
if (Platform.OS === 'web') {
  const style = document.createElement('style');
  style.textContent = `
    html, body, #root {
      height: 100%;
      width: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    #root > div {
      display: flex;
      flex-direction: column;
      flex: 1;
      height: 100%;
      min-height: 0;
    }
  `;
  document.head.appendChild(style);
}

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
