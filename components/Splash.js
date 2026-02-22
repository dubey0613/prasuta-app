import React, { useEffect, useRef, useState } from 'react';
import { Animated, View, Text, StyleSheet, Dimensions } from 'react-native';
import colors from '../theme/colors';
import typography from '../theme/typography';
import Logo from './Logo';

const { width, height } = Dimensions.get('window');

export default function Splash({ duration = 1500 }) {
  const [visible, setVisible] = useState(true);
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Entrance + subtle pop, then fade out
    Animated.sequence([
      Animated.timing(scale, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.delay(400),
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1.08, duration: 500, useNativeDriver: true }),
      ]),
    ]).start(() => {
      setVisible(false);
    });
  }, [opacity, scale]);

  if (!visible) return null;

  return (
    <Animated.View pointerEvents="none" style={[styles.container, { opacity }]}> 
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}> 
        <Logo size={88} />
        <Text style={styles.title}>Prasuta</Text>
        <Text style={styles.subtitle}>Gentle maternal mental health support</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    zIndex: 9999,
  },
  card: {
    width: Math.min(420, width - 48),
    padding: 28,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
  },
  emblem: {
    width: 88,
    height: 88,
    borderRadius: 22,
    backgroundColor: colors.primary,
    marginBottom: 16,
    // soft inner ring
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
  },
  title: {
    fontSize: typography.fontSizes.h1,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: typography.fontSizes.small,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
