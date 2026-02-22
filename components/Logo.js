import React from 'react';
import { View, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import { radii } from '../theme/spacing';

// Minimal abstract maternal symbol built from circles — scales well at small sizes
export default function Logo({ size = 88 }) {
  const outer = size;
  const inner = Math.round(size * 0.54);
  const child = Math.round(size * 0.34);

  return (
    <View style={[styles.wrapper, { width: outer, height: outer, borderRadius: outer / 2 }]}> 
      <View style={[styles.outerCircle, { width: outer, height: outer, borderRadius: outer / 2 }]} />
      <View style={[styles.innerCircle, { width: inner, height: inner, borderRadius: inner / 2, left: outer*0.18, top: outer*0.12 }]} />
      <View style={[styles.childCircle, { width: child, height: child, borderRadius: child / 2, right: outer*0.18, bottom: outer*0.14 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', justifyContent: 'center' },
  outerCircle: {
    position: 'absolute',
    backgroundColor: 'rgba(108,99,255,0.08)',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
  },
  innerCircle: {
    position: 'absolute',
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.06)'
  },
  childCircle: {
    position: 'absolute',
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.primary,
  }
});
