const colors = {
  primary: '#6C63FF',
  secondary: '#9C95FF',
  background: '#0F0F14',
  card: '#1C1C23',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B5',

  // neutrals
  white: '#FFFFFF',
  border: 'rgba(255,255,255,0.04)'
};

// semantic colors
colors.success = '#22C55E';
colors.warning = '#F59E0B';
colors.danger = '#EF4444';

// Reusable card style hint
const card = {
  background: colors.card,
  borderColor: colors.border,
  shadowKey: 'high'
};

export { colors as default, card };

