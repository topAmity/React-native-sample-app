/**
 * @format
 */

// Start the network logger BEFORE anything else imports/uses XHR, so it
// captures every request (including the Amity SDK's startup + upload calls).
// It patches the global XMLHttpRequest, which axios (used by the SDK) runs on.
import { startNetworkLogging } from 'react-native-network-logger';
startNetworkLogging({ maxRequests: 500 });

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
