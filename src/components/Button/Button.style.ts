import {StyleSheet} from 'react-native';
import {palette} from '../../theme/palette';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: palette.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: palette.shadow,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4},
    elevation: 2,
  },
  buttonNeutral: {
    backgroundColor: palette.card,
    borderColor: palette.border,
  },
  text: {color: '#fff', fontWeight: '800', letterSpacing: 0.4},
  textNeutral: {color: palette.text},
  disabled: {opacity: 0.6},
  sm: {paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8},
  textSm: {fontSize: 13},
});
