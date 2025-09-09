import React from 'react';
import {Alert, SafeAreaView, Text, View} from 'react-native';
import TextField from '../../components/TextField/TextField';
import Button from '../../components/Button/Button';
import {useAuthStore} from '../../store/authStore';
import {styles} from './Login.style';

type Props = {onLoggedIn: () => void};

export default function LoginScreen({onLoggedIn}: Props): React.JSX.Element {
  const {status, error, login, register, biometricLogin} = useAuthStore();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isRegister, setIsRegister] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | undefined>('');

  const isEmailValid = /.+@.+\..+/.test(email);
  const isPasswordValid = password.length >= 6;

  const onLogin = async () => {
    setLocalError(undefined);
    if (!isEmailValid || !isPasswordValid) {
      setLocalError(
        'Enter a valid email and a password of at least 6 characters.',
      );
      return;
    }
    await login(email, password);
    if (useAuthStore.getState().token) {
      onLoggedIn();
    }
  };
  const onRegister = async () => {
    try {
      setLocalError(undefined);
      if (!isEmailValid || !isPasswordValid) {
        setLocalError(
          'Enter a valid email and a password of at least 6 characters.',
        );
        return;
      }
      await register(email, password);
      await login(email, password);
      if (useAuthStore.getState().token) {
        onLoggedIn();
      }
    } catch (e: any) {
      Alert.alert('Register failed', e?.message || 'Error');
    }
  };
  const onBiometric = async () => {
    try {
      await biometricLogin();
      if (useAuthStore.getState().token) {
        onLoggedIn();
      }
    } catch (e: any) {
      Alert.alert('Biometric login failed', e?.message || 'Error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <View style={styles.form}>
          <Text style={styles.title}>
            uTrack {isRegister ? 'Register' : 'Login'}
          </Text>
          <View style={styles.control}>
            <TextField
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
          </View>
          <View style={styles.control}>
            <TextField
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>
          <View style={styles.control}>
            {isRegister ? (
              <Button
                title={status === 'loading' ? '...' : 'Register'}
                onPress={onRegister}
                variant="primary"
              />
            ) : (
              <Button
                title={status === 'loading' ? '...' : 'Login'}
                onPress={onLogin}
                variant="primary"
              />
            )}
          </View>
          <View style={styles.control}>
            {isRegister ? (
              <Button
                title="Login"
                onPress={() => setIsRegister(false)}
                variant="neutral"
                size="sm"
              />
            ) : (
              <Button
                title="Register"
                onPress={() => setIsRegister(true)}
                variant="neutral"
                size="sm"
              />
            )}
          </View>
          <View style={styles.control}>
            <Button
              title="Login with Biometrics"
              onPress={onBiometric}
              variant="neutral"
            />
          </View>
          {!!(localError || error) && (
            <Text style={styles.error}>{localError || error}</Text>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
