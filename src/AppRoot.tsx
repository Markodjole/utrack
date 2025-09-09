import React from 'react';
import LoginScreen from './screens/Login/Login';
import ArticlesScreen from './screens/Articles/Articles';
import ArticleDetail from './screens/ArticleDetail/ArticleDetail';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import Splash from './screens/Splash/Splash';
import {useAuthStore} from './store/authStore';
import {Article} from './types';

function RootInner(): React.JSX.Element {
  const {token, expiresAt, logout} = useAuthStore();
  React.useEffect(() => {
    if (!token || !expiresAt) {
      return;
    }
    const remainingMs = expiresAt - Date.now();
    if (remainingMs <= 0) {
      logout();
      return;
    }
    const t = setTimeout(() => {
      logout();
    }, remainingMs);
    return () => clearTimeout(t);
  }, [token, expiresAt, logout]);
  const [showSplash, setShowSplash] = React.useState(true);
  React.useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 700);
    return () => clearTimeout(t);
  }, []);
  if (showSplash) {
    return <Splash onDone={() => setShowSplash(false)} delayMs={700} />;
  }
  if (!token) {
    return <LoginScreen onLoggedIn={() => {}} />;
  }
  return <ArticlesScreen />;
}

export default function AppRoot(): React.JSX.Element {
  type RootStackParamList = {
    Back: undefined;
    ArticleDetail: {article: Article};
  };
  const Stack = createNativeStackNavigator<RootStackParamList>();
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Back"
          component={RootInner}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ArticleDetail"
          component={ArticleDetail}
          options={{title: 'Back'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
