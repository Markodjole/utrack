import React from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import TextField from '../../components/TextField/TextField';
import Button from '../../components/Button/Button';
import {styles} from './Editor.style';

type Props = {
  route: {params?: {id?: string; title?: string; bodyHtml?: string; tagsCsv?: string}};
  navigation: any;
  onSave?: (p: {id?: string; title: string; bodyHtml: string; tagsCsv: string}) => void;
};

export default function Editor({route, navigation, onSave}: Props): React.JSX.Element {
  const {id, title = '', bodyHtml = '', tagsCsv = ''} = route.params || {};
  const [state, setState] = React.useState({title, bodyHtml, tagsCsv});
  const submit = () => onSave?.({id, ...state});

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TextField placeholder="Title" value={state.title} onChangeText={t => setState(s => ({...s, title: t}))} />
        <TextField placeholder="Body (HTML)" value={state.bodyHtml} onChangeText={t => setState(s => ({...s, bodyHtml: t}))} multiline numberOfLines={6} />
        <TextField placeholder="Tags (comma separated)" value={state.tagsCsv} onChangeText={t => setState(s => ({...s, tagsCsv: t}))} />
        <Button title="Save" onPress={submit} />
      </ScrollView>
    </SafeAreaView>
  );
}


