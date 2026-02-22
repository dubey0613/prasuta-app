// Soft shadow presets tuned for Android elevation and iOS shadow props
const shadows = {
  low: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6
  },
  medium: {
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.10,
    shadowRadius: 16
  },
  high: {
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 24
  },

  // convenience combined card style generator
  card(level = 'medium') {
    return shadows[level] || shadows.medium;
  }
};

export default shadows;
