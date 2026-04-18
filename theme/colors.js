const colors = {
  primary: "#D4577A",
  primaryLight: "#F2A6B8",
  primaryDark: "#B03E60",
  secondary: "#E8899E",
  accent: "#F9C5D1",
  background: "#FFF5F7",
  card: "#FFFFFF",
  cardAlt: "#FFF0F3",
  textPrimary: "#2D1F2D",
  textSecondary: "#7A6278",

  // neutrals
  white: "#FFFFFF",
  border: "rgba(180,120,140,0.12)",
  overlay: "rgba(45,31,45,0.06)",
};

// semantic colors
colors.success = "#2EAD6B";
colors.warning = "#E8983E";
colors.danger = "#D94452";

// Reusable card style hint
const card = {
  background: colors.card,
  borderColor: colors.border,
  shadowKey: "high",
};

export { card, colors as default };
