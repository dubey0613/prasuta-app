import React from "react";
import { StyleSheet, View } from "react-native";

export default function PhoneIcon({ size = 18, color = "#fff" }) {
  const s = size;
  return (
    <View style={[styles.wrap, { width: s, height: s * 1.1 }]}>
      <View
        style={[
          styles.handset,
          {
            width: s * 0.64,
            height: s * 0.9,
            borderRadius: s * 0.18,
            backgroundColor: color,
          },
        ]}
      />
      <View
        style={[
          styles.dot,
          {
            right: 0,
            bottom: 0,
            width: s * 0.28,
            height: s * 0.28,
            borderRadius: s * 0.14,
            backgroundColor: "rgba(255,255,255,0.9)",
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
  handset: { transform: [{ rotate: "-30deg" }], alignSelf: "center" },
  dot: { position: "absolute" },
});
