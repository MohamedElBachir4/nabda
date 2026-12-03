import React, { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { store } from "./src/store";
import { View } from "react-native";
import RootNavigator from "./src/navigation/RootNavigator";
import { hydratePendingNotifications } from "./src/utils/notifications";

export default function App() {
  useEffect(() => {
    hydratePendingNotifications().catch(() => undefined);
  }, []);

  return (
    <Provider store={store}>
      <View style={{ flex: 1, minHeight: 0, height: "100%" }}>
        <RootNavigator />
      </View>
      <StatusBar style="dark" />
    </Provider>
  );
}
