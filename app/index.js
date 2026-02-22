import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../theme/colors';
import spacing, { radii } from '../theme/spacing';
import shadows from '../theme/shadows';
import PremiumCard from '../components/PremiumCard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import typography from '../theme/typography';

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState('there');
  const insets = useSafeAreaInsets();

  useEffect(() => {
    async function load() {
      try {
        const stored = await AsyncStorage.getItem('userName');
        if (stored) setName(stored.split(' ')[0]);
      } catch (e) {
        console.warn('Failed to load user name', e);
      }
    }
    load();
  }, []);

  const items = [
    { key: 'screening', icon: '🩺', title: 'Start screening', subtitle: 'Quick mental health check', onPress: () => router.push('/screening') },
    { key: 'learn', icon: '📚', title: 'Read guidance', subtitle: 'Practical postpartum tips', onPress: () => router.push('/content') },
    { key: 'help', icon: '🤝', title: 'Find support', subtitle: 'Contact a professional', onPress: () => router.push('/referral') },
  ];

  return (
    <ScrollView contentContainerStyle={[styles.container, { paddingTop: spacing.container + Math.max(insets.top, 12) }]}>
      <View style={styles.header}>
        <Text style={[styles.greeting, { fontSize: typography.fontSizes.h1 }]}>{`Hello, ${name}`}</Text>
        <Text style={[styles.subheading, { fontSize: typography.fontSizes.h3 }]}>Take care of your mental wellbeing</Text>
      </View>

      <View style={styles.cardsWrap}>
        {items.map((it) => (
          <PremiumCard key={it.key} icon={it.icon} title={it.title} subtitle={it.subtitle} onPress={it.onPress} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: spacing.container, backgroundColor: colors.background, minHeight: '100%' },
  header: { paddingBottom: spacing.md },
  greeting: { fontWeight: '900', color: colors.textPrimary, marginBottom: 6 },
  subheading: { color: colors.textSecondary, opacity: 0.95 },
  cardsWrap: { marginTop: spacing.lg, paddingBottom: spacing.xl },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    padding: spacing.card,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  cardPressed: { opacity: 0.95 },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  emojiWrap: { width: 64, height: 64, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.03)', alignItems: 'center', justifyContent: 'center', marginRight: 18 },
  emoji: { fontSize: 28 },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  cardSubtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 6 },
  arrowWrap: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  arrow: { fontSize: 22, color: colors.textSecondary },
});
