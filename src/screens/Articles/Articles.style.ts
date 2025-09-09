import {StyleSheet} from 'react-native';
import {palette} from '../../theme/palette';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: palette.bg},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12},
  title: {fontSize: 24, fontWeight: '800', color: palette.text},
  filters: {flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingBottom: 12},
  search: {flex: 1},
  sortRow: {flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingBottom: 12},
  empty: {textAlign: 'center', marginTop: 24, color: palette.textMuted},
  emptyList: {flexGrow: 1, justifyContent: 'center'},
});


