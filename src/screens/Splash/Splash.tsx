import React from 'react';
import {SafeAreaView, Text, View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {palette} from '../../theme/palette';
import {styles} from './Splash.style';

type Props = {onDone: () => void; delayMs?: number};

export default function Splash({onDone, delayMs = 900}: Props): React.JSX.Element {
  React.useEffect(() => {
    const t = setTimeout(onDone, delayMs);
    return () => clearTimeout(t);
  }, [onDone, delayMs]);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[palette.primary, palette.primaryMid, palette.cyan]}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <Text style={styles.logoText}>U</Text>
        <View style={{marginTop: 16, alignItems: 'center'}}>
          <Text style={styles.title}>uTrack Articles</Text>
          <Text style={styles.subtitle}>Loading…</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}


