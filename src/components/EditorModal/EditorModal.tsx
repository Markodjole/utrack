import React from 'react';
import {Modal, SafeAreaView, Text, View} from 'react-native';
import TextField from '../TextField/TextField';
import Button from '../Button/Button';
import {styles} from './EditorModal.style';

type Props = {
  visible: boolean;
  mode: 'new' | 'edit';
  title: string;
  bodyHtml: string;
  tagsCsv: string;
  onChange: (patch: {title?: string; bodyHtml?: string; tagsCsv?: string}) => void;
  onSave: () => void;
  onCancel: () => void;
};

export default function EditorModal({
  visible,
  mode,
  title,
  bodyHtml,
  tagsCsv,
  onChange,
  onSave,
  onCancel,
}: Props) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onCancel}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            {mode === 'new' ? 'New' : 'Edit'} Article
          </Text>
          <Button title="Save" onPress={onSave} />
        </View>
        <View style={styles.content}>
          <TextField
            placeholder="Title"
            value={title}
            onChangeText={t => onChange({title: t})}
          />
          <TextField
            placeholder="Body (HTML)"
            multiline
            numberOfLines={6}
            value={bodyHtml}
            onChangeText={t => onChange({bodyHtml: t})}
            style={styles.bodyInput}
          />
          <TextField
            placeholder="Tags (comma separated)"
            value={tagsCsv}
            onChangeText={t => onChange({tagsCsv: t})}
          />
          <Button title="Cancel" onPress={onCancel} style={styles.cancelBtn} />
        </View>
      </SafeAreaView>
    </Modal>
  );
}


