import React, { useEffect, useRef, useState } from "react";
import { Animated, Platform, StyleSheet, TextInput } from "react-native";
import colors from "../theme/colors";
import { radii } from "../theme/spacing";

export default function PremiumInput({
  label,
  value,
  onChangeText,
  keyboardType = "default",
  secureTextEntry = false,
  multiline = false,
  style,
}) {
  const [focused, setFocused] = useState(false);
  const anim = useRef(
    new Animated.Value(value && value.length ? 1 : 0),
  ).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: focused || (value && value.length) ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [focused, value]);

  const labelTranslateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [14, -8],
  });
  const labelFontSize = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 12],
  });
  const borderColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, colors.primary],
  });

  return (
    <Animated.View style={[styles.wrapper, { borderColor }, style]}>
      <Animated.Text
        style={[
          styles.label,
          {
            transform: [{ translateY: labelTranslateY }],
            fontSize: labelFontSize,
          },
        ]}
        numberOfLines={1}
      >
        {label}
      </Animated.Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        placeholder={""}
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        underlineColorAndroid="transparent"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
    borderWidth: 1,
    // subtle shadow for elevation
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      },
      android: { elevation: 6 },
    }),
  },
  label: {
    position: "absolute",
    left: 18,
    color: colors.textSecondary,
    fontWeight: "700",
  },
  input: {
    color: colors.textPrimary,
    fontSize: 16,
    padding: 0,
    marginTop: 4,
    minHeight: 44,
  },
});
