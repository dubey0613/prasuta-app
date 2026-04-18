import React from "react";
import { Image, StyleSheet } from "react-native";

export default function Logo({ size = 88 }) {
  return (
    <Image
      source={require("../assets/images/logo.jpg")}
      style={[
        styles.logo,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
      resizeMode="cover"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    backgroundColor: "transparent",
  },
});
