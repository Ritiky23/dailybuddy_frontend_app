import React from "react";
import { View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ScreenWrapper({ children }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingBottom: 60 + insets.bottom }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F9FF" },
});
