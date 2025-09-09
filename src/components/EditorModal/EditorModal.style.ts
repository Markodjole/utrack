import {StyleSheet} from 'react-native';
import {palette} from '../../theme/palette';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: palette.bg},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {fontSize: 24, fontWeight: '800', color: palette.text},
  content: {padding: 16, gap: 12},
  bodyInput: {height: 160, textAlignVertical: 'top'},
  cancelBtn: {alignSelf: 'flex-start', marginTop: 8},
});

