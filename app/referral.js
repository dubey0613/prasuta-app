import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";
import colors from "../theme/colors";
import shadows from "../theme/shadows";
import { radii } from "../theme/spacing";
import PhoneIcon from '../components/icons/PhoneIcon';
import WhatsAppIcon from '../components/icons/WhatsAppIcon';
import EmailIcon from '../components/icons/EmailIcon';

// Contact details — replace with real service numbers/emails as needed
const CONTACTS = {
  phone: "+911234567890",
  whatsapp: "+911234567890",
  email: "support@prasuta.org",
};

function ContactCard({ title, subtitle, Icon, onPress, accessibilityLabel }) {
  return (
    <View style={styles.cardWrap}>
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{title}</Text>
          {subtitle ? <Text style={styles.cardSubtitle}>{subtitle}</Text> : null}
        </View>
        <Pressable
          onPress={onPress}
          accessibilityLabel={accessibilityLabel}
          style={({ pressed }) => [
            styles.cardButton,
            pressed && styles.cardButtonPressed,
            shadows.card('low'),
          ]}
        >
          {Icon ? <Icon size={18} color="#fff" /> : null}
        </Pressable>
      </View>
    </View>
  );
}

export default function Referral() {
  const { score } = useLocalSearchParams();
  const numericScore = score ? Number(score) : null;
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  async function handleCall() {
    const url = `tel:${CONTACTS.phone}`;
    Linking.openURL(url).catch(() => null);
  }

  async function handleWhatsApp() {
    // whatsapp direct link
    const clean = CONTACTS.whatsapp.replace(/[^+0-9]/g, "");
    const url = `https://wa.me/${clean.replace("+", "")}`;
    Linking.openURL(url).catch(() => null);
  }

  async function handleEmail() {
    const url = `mailto:${CONTACTS.email}?subject=${encodeURIComponent("Support request")}`;
    Linking.openURL(url).catch(() => null);
  }

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 24) }]}>
      <View style={styles.header}>
        <Text style={styles.heading}>{t("referralHeading")}</Text>
        <Text style={styles.sub}>{t("referralSubtitle")}</Text>
      </View>

      {numericScore >= 13 ? (
        <View style={styles.alertWrap}>
          <View style={styles.alertCard}>
            <View style={styles.alertBorder} />
            <View style={styles.alertContent}>
              <Text style={styles.alertText}>{t("emergencyMessage")}</Text>
            </View>
          </View>
        </View>
      ) : null}

      <View style={styles.section}>
        <ContactCard
          title={t('counsellorTitle')}
          subtitle={t('counsellorSubtitle')}
          Icon={PhoneIcon}
          onPress={handleCall}
          accessibilityLabel={t('call')}
        />

        <ContactCard
          title={t('whatsappTitle')}
          subtitle={t('whatsappSubtitle')}
          Icon={WhatsAppIcon}
          onPress={handleWhatsApp}
          accessibilityLabel={t('openWhatsApp')}
        />

        <ContactCard
          title={t('emailTitle')}
          subtitle={t('emailSubtitle')}
          Icon={EmailIcon}
          onPress={handleEmail}
          accessibilityLabel={t('sendEmail')}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.disclaimer}>{t("referralDisclaimer")}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 24 },
  header: { paddingVertical: 32 },
  heading: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 8,
  },
  sub: { color: colors.textSecondary, fontSize: 16, lineHeight: 22 },

  alertWrap: { paddingVertical: 12 },
  alertCard: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    flexDirection: "row",
    overflow: "hidden",
  },
  alertBorder: { width: 6, backgroundColor: colors.danger },
  alertContent: { padding: 18, flex: 1 },
  alertText: { color: colors.textPrimary, fontWeight: "700", fontSize: 14 },

  section: { marginTop: 20 },
  cardWrap: { marginBottom: 18 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    padding: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardContent: { flex: 1, paddingRight: 12 },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 6,
  },
  cardSubtitle: { color: colors.textSecondary, fontSize: 14, lineHeight: 20 },
  cardButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: radii.medium,
  },
  cardButtonPressed: { opacity: 0.92 },
  cardButtonLabel: { color: "#fff", fontWeight: "800", fontSize: 14 },

  footer: { marginTop: 28, paddingBottom: 40 },
  disclaimer: {
    color: colors.textSecondary,
    opacity: 0.8,
    fontSize: 12,
    lineHeight: 18,
  },
});
