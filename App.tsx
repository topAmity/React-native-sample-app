/**
 * Amity Social UIKit sample app.
 *
 * A small toggle bar switches between two test screens:
 *  - "Signed-in": the full social experience logged in as a fixed user
 *    (AmityUiKitProvider + AmityUiKitSocial), themed by uikit.config.json.
 *  - "Visitor":   the visitor-mode flow (VisitorScreen) — anonymous browsing
 *    with a community-guidelines modal and create-profile signup.
 *
 * No Firebase / push is wired up here — the UIKit treats `fcmToken` as
 * optional, so the app runs without any push credentials.
 *
 * @format
 */

import 'react-native-gesture-handler';
import * as React from 'react';
import { LogBox, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import NetworkLogger from 'react-native-network-logger';
import {
  AmityUiKitProvider,
  AmityUiKitSocial,
AmityPostCommentComponent
} from '@amityco/react-native-social-uikit';
import config from './uikit.config.json';
import VisitorScreen from './VisitorScreen';

// The UIKit is noisy with dev warnings; silence them in the sample app.
LogBox.ignoreAllLogs(true);

// ---------------------------------------------------------------------------
// Credentials. Reused from the reference example (region: us).
// Replace these with your own Amity API key / region / endpoint to point the
// sample app at your network.
// ---------------------------------------------------------------------------
const API_KEY = 'b0ebeb5939def76019308d4a530b12ddd558dde5bf346e2e';
const API_REGION = 'us';
const API_ENDPOINT = 'https://api.us.amity.co';

// The identity the signed-in screen logs in as. Change to any user id you want
// to test with.
const USER_ID = 'sample-app-user';
const DISPLAY_NAME = 'Sample App User';

/** The full social experience, logged in as a fixed user. */
function SignedInScreen() {
  return (
    <AmityUiKitProvider
      apiKey={API_KEY}
      apiRegion={API_REGION}
      apiEndpoint={API_ENDPOINT}
      userId={USER_ID}
      displayName={DISPLAY_NAME}
      authToken=''
      // node_modules can carry two copies of the config type, so the JSON's
      // inferred type and the provider's expected type are nominally distinct.
      configs={config as any}
    >
      <AmityUiKitSocial />
    </AmityUiKitProvider>
  );
}

type ScreenName = 'signedIn' | 'visitor';

export default function App() {
  const [screen, setScreen] = React.useState<ScreenName>('signedIn');
  // Toggles the in-app network inspector (react-native-network-logger). Use it
  // to inspect the Amity SDK's HTTP traffic — e.g. the avatar upload request,
  // its headers/body and the server response — when an upload fails.
  const [showNetwork, setShowNetwork] = React.useState(false);

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.switcher}>
        <TouchableOpacity
          style={[styles.tab, screen === 'signedIn' && styles.tabActive]}
          onPress={() => setScreen('signedIn')}
        >
          <Text style={[styles.tabText, screen === 'signedIn' && styles.tabTextActive]}>
            Signed-in
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, screen === 'visitor' && styles.tabActive]}
          onPress={() => setScreen('visitor')}
        >
          <Text style={[styles.tabText, screen === 'visitor' && styles.tabTextActive]}>
            Visitor
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.netButton}
          onPress={() => setShowNetwork(true)}
        >
          <Text style={styles.netButtonText}>🛜 Net</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Key each screen so switching fully remounts the provider (avoids a
            stale session when flipping between signed-in and visitor mode). */}
        {screen === 'signedIn' ? (
          <SignedInScreen key="signedIn" />
        ) : (
          <VisitorScreen
            key="visitor"
            apiKey={API_KEY}
            apiRegion={API_REGION}
            apiEndpoint={API_ENDPOINT}
          />
        )}
      </View>

      {/* In-app network inspector. Open it, reproduce the failing upload, then
          tap the failed request to see its status, headers, request body and
          the server's response. */}
      <Modal
        visible={showNetwork}
        animationType="slide"
        onRequestClose={() => setShowNetwork(false)}
      >
        <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
          <View style={styles.netHeader}>
            <Text style={styles.netTitle}>Network Inspector</Text>
            <TouchableOpacity onPress={() => setShowNetwork(false)}>
              <Text style={styles.netClose}>Close</Text>
            </TouchableOpacity>
          </View>
          <NetworkLogger />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
  switcher: {
    flexDirection: 'row',
    padding: 8,
    gap: 8,
    backgroundColor: '#f5f6f8',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#d9dce3',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#e7e9ee',
  },
  tabActive: {
    backgroundColor: '#1054de',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#636878',
  },
  tabTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  netButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#222',
  },
  netButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
  },
  netHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#d9dce3',
  },
  netTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  netClose: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1054de',
  },
});
