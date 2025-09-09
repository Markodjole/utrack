import {StyleSheet} from 'react-native';
import {palette} from '../../theme/palette';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: palette.bg},
  image: {width: '100%', height: 240, backgroundColor: palette.border},
  content: {padding: 16},
  title: {fontSize: 24, fontWeight: '800', color: palette.text},
  body: {marginTop: 8, color: palette.textMuted, lineHeight: 22},
  actions: {flexDirection: 'row', gap: 8, padding: 16},
});


