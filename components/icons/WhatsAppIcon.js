import React from "react";
import { StyleSheet, View } from "react-native";

export default function WhatsAppIcon({ size = 18, color = "#fff" }) {
  const s = size;
  return (
    <View style={[styles.wrap, { width: s, height: s }]}>
      <View
        style={[
          styles.circle,
          { width: s, height: s, borderRadius: s / 2, backgroundColor: color },
        ]}
      />
      <View
        style={[
          styles.bubble,
          {
            width: s * 0.62,
            height: s * 0.62,
            borderRadius: s * 0.12,
            right: s * 0.04,
            bottom: s * 0.02,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  circle: { alignSelf: "center" },
  bubble: { position: "absolute", backgroundColor: "#fff", opacity: 0.12 },
});
