import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import colors from "../theme/colors";
import shadows from "../theme/shadows";
import { radii } from "../theme/spacing";

export default function SecondaryButton({ label, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        shadows.card("low"),
        style,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderRadius: radii.medium,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.92 },
  label: { color: colors.textPrimary, fontWeight: "700", fontSize: 16 },
});
