import {StyleSheet} from 'react-native';
import {palette} from '../../theme/palette';
import {textStyles} from '../../theme/typography';

export const styles = StyleSheet.create({
  card: {
    marginHorizontal: 0,
    marginVertical: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 12,
    backgroundColor: palette.card,
    shadowColor: palette.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 2},
    elevation: 2,
  },
  title: {
    ...textStyles.title,
    marginBottom: 6,
  },
  body: textStyles.muted,
  tags: textStyles.muted,
  image: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: palette.border,
  },
  placeholder: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: palette.border,
  },
  placeholderText: {
    color: palette.textMuted,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  row: {flexDirection: 'row', gap: 8},
  smallBtn: {paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8},
  edit: {backgroundColor: palette.accent},
  del: {backgroundColor: palette.primaryMid},
});
