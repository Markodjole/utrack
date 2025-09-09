import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

function ArticleScreen({onGoUTrack}: {onGoUTrack: () => void}): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.center}>
        <Text style={styles.title}>article</Text>
        <TouchableOpacity style={styles.button} onPress={onGoUTrack}>
          <Text style={styles.buttonText}>Go to utrack</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function UTrackScreen({onGoArticle}: {onGoArticle: () => void}): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.center}>
        <Text style={styles.title}>utrack</Text>
        <TouchableOpacity style={styles.button} onPress={onGoArticle}>
          <Text style={styles.buttonText}>Go to article</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App(): React.JSX.Element {
  const [screen, setScreen] = React.useState<'Article' | 'UTrack'>('Article');

  if (screen === 'Article') {
    return <ArticleScreen onGoUTrack={() => setScreen('UTrack')} />;
  }

  return <UTrackScreen onGoArticle={() => setScreen('Article')} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: '#111',
  },
  button: {
    marginTop: 24,
    backgroundColor: '#111',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
