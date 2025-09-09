import {TextStyle} from 'react-native';
import {palette} from './palette';

type Typography = {
  bigTitle: TextStyle;
  title: TextStyle;
  subtitle: TextStyle;
  body: TextStyle;
  caption: TextStyle;
  muted: TextStyle;
};
export const textStyles: Typography = {
  bigTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: palette.text,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.text,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.text,
  },
  body: {
    fontSize: 14,
    color: palette.text,
  },
  caption: {
    fontSize: 12,
    color: palette.text,
  },
  muted: {
    fontSize: 14,
    color: palette.textMuted,
  },
};
export type TypographyPreset = keyof typeof textStyles;
