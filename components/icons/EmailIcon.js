import React from "react";
import { StyleSheet, View } from "react-native";

export default function EmailIcon({ size = 18, color = "#fff" }) {
  const s = size;
  return (
    <View style={[styles.wrap, { width: s * 1.3, height: s }]}>
      <View
        style={[
          styles.rect,
          {
            borderRadius: 4,
            borderColor: color,
            width: s * 1.3,
            height: s,
            backgroundColor: color,
          },
        ]}
      />
      <View
        style={[
          styles.flap,
          {
            width: s * 0.9,
            height: s * 0.4,
            transform: [{ rotate: "0deg" }],
            top: s * 0.18,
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
  rect: { alignSelf: "center", opacity: 0.95 },
  flap: {
    position: "absolute",
    backgroundColor: "rgba(255,255,255,0.16)",
    alignSelf: "center",
  },
});
