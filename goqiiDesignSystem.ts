
import { StyleSheet } from 'react-native';

export const Colors = {
  primary: '#35b400',
  primaryDark: '#2d9900',
  background: '#F5F6F8',
  white: '#FFFFFF',
  textPrimary: '#1A1C1E',
  textSecondary: '#FFFFFF',
  textLightGray: '#909090',
  blueBtn: '#007AFF',
  border: '#E0E0E0',
  separator: '#EEEEEE',
  danger: '#FF3B30',
  warning: '#FF9500',
};

export const Typography = StyleSheet.create({
  h1: { fontSize: 32, fontWeight: '900', color: Colors.textPrimary },
  h2: { fontSize: 24, fontWeight: '900', color: Colors.textPrimary },
  h4: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  h6: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  heading: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  body: { fontSize: 12, fontWeight: '500', color: Colors.textLightGray },
  bodySmall: { fontSize: 10, fontWeight: '600', color: Colors.textLightGray },
  italic: { fontStyle: 'italic' },
  bold: { fontWeight: '700' },
  black: { fontWeight: '900' },
  uppercase: { textTransform: 'uppercase' },
  trackingTight: { letterSpacing: -0.5 },
  trackingWide: { letterSpacing: 1 },
});

export const Layout = {
  radius: 12,
  radius10: 10,
  fullRadius: 9999,
  p15: 15,
  p10: 10,
  p20: 20,
};

export const GlobalStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Layout.radius,
    padding: Layout.p15,
    borderWidth: 1,
    borderColor: Colors.separator,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: Layout.fullRadius,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  flexCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  }
});
