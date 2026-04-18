// Typography scale for Prasuta — clean, readable, premium
const fontSizes = {
  h1: 34,
  h2: 28,
  h3: 20,
  body: 18,
  small: 14,
  caption: 12,
};

const lineHeights = {
  h1: 44,
  h2: 36,
  h3: 28,
  body: 28,
  small: 20,
};

const fontWeights = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
};

const typography = {
  fontFamily: "System",
  fontSizes,
  lineHeights,
  fontWeights,

  variants: {
    heading: {
      fontSize: fontSizes.h1,
      lineHeight: lineHeights.h1,
      fontWeight: fontWeights.bold,
    },
    title: {
      fontSize: fontSizes.h2,
      lineHeight: lineHeights.h2,
      fontWeight: fontWeights.semibold,
    },
    subtitle: {
      fontSize: fontSizes.h3,
      lineHeight: lineHeights.h3,
      fontWeight: fontWeights.semibold,
    },
    body: {
      fontSize: fontSizes.body,
      lineHeight: lineHeights.body,
      fontWeight: fontWeights.regular,
    },
    caption: {
      fontSize: fontSizes.caption,
      lineHeight: lineHeights.small,
      fontWeight: fontWeights.regular,
    },
  },
};

export default typography;
