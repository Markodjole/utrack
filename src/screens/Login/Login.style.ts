import {StyleSheet} from 'react-native';
import {palette} from '../../theme/palette';
import {textStyles} from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: palette.bg},
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    width: '100%',
    gap: 12,
  },
  form: {width: 340, maxWidth: 360},
  control: {width: '100%', marginTop: 8},
  title: {
    ...textStyles.bigTitle,
    marginBottom: 16,
  },
  error: {color: palette.accent, marginTop: 8},
  spacer: {height: 8},
});
