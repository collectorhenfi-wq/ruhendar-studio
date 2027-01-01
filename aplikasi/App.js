import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, BackHandler, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { NavigationBar } from "expo-navigation-bar";
import { WebView } from "react-native-webview";

import config from "./config.json";

const WEB_SCHEME = /^(https?|about|blob|data):/i;

export default function App() {
  const web = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      if (canGoBack && web.current) {
        web.current.goBack();
        return true;
      }
      return false;
    });
    return () => listener.remove();
  }, [canGoBack]);

  const openRequest = useCallback((request) => {
    if (WEB_SCHEME.test(request.url)) {
      return true;
    }
    Linking.openURL(request.url).catch(() => {});
    return false;
  }, []);

  const retry = useCallback(() => {
    setFailed(false);
    setAttempt((value) => value + 1);
  }, []);

  return (
      <View style={styles.page}>
        <StatusBar hidden />
        <NavigationBar hidden />
        {failed ? (
          <View style={styles.center}>
            <Text style={styles.title}>Tidak bisa terhubung</Text>
            <Text style={styles.text}>Cek koneksi internet kamu, lalu coba lagi.</Text>
            <Pressable accessibilityRole="button" onPress={retry} style={styles.button}>
              <Text style={styles.buttonText}>Coba lagi</Text>
            </Pressable>
          </View>
        ) : (
          <WebView
            key={attempt}
            ref={web}
            source={{ uri: config.url }}
            style={styles.web}
            originWhitelist={["*"]}
            onShouldStartLoadWithRequest={openRequest}
            onNavigationStateChange={(state) => setCanGoBack(state.canGoBack)}
            onError={() => setFailed(true)}
            onContentProcessDidTerminate={() => web.current && web.current.reload()}
            onRenderProcessGone={retry}
            onFileDownload={({ nativeEvent }) => Linking.openURL(nativeEvent.downloadUrl).catch(() => {})}
            startInLoadingState
            renderLoading={() => (
              <View style={styles.loading}>
                <ActivityIndicator size="large" color="#ffd263" />
              </View>
            )}
            geolocationEnabled
            mediaCapturePermissionGrantType="grantIfSameHostElsePrompt"
            mediaPlaybackRequiresUserAction={false}
            allowsInlineMediaPlayback
            allowsBackForwardNavigationGestures
            domStorageEnabled
            setBuiltInZoomControls={false}
            setDisplayZoomControls={false}
            automaticallyAdjustContentInsets={false}
            contentInsetAdjustmentBehavior="never"
            sharedCookiesEnabled
            setSupportMultipleWindows={false}
          />
        )}
      </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: config.color },
  web: { flex: 1, backgroundColor: config.color },
  loading: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center", backgroundColor: config.color },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, backgroundColor: config.color },
  title: { fontSize: 20, fontWeight: "700", color: "#f5f7fc", textAlign: "center" },
  text: { marginTop: 8, fontSize: 15, color: "#b5bfd2", textAlign: "center" },
  button: { marginTop: 24, borderRadius: 999, backgroundColor: "#ffd263", paddingHorizontal: 28, paddingVertical: 14 },
  buttonText: { fontSize: 15, fontWeight: "600", color: "#101826" },
});
