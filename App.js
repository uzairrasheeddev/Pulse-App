import React, {useState, useEffect} from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Theme
import {lightTheme, darkTheme} from './app/theme/theme';
import ThemeContext from './app/theme/ThemeContext';

// Navigation
import AppNavigator from './app/navigation/AppNavigator';

// Onboarding
import OnboardingNavigator from './app/navigation/OnboardingNavigator';

const App = () => {
  const deviceTheme = useColorScheme();
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);
  const [theme, setTheme] = useState(deviceTheme === 'dark' ? 'dark' : 'light');

  useEffect(() => {
    AsyncStorage.getItem('alreadyLaunched').then(value => {
      if (value === null) {
        AsyncStorage.setItem('alreadyLaunched', 'true');
        setIsFirstLaunch(true);
      } else {
        setIsFirstLaunch(false);
      }
    });

    AsyncStorage.getItem('theme').then(savedTheme => {
      if (savedTheme) {
        setTheme(savedTheme);
      }
    });
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    AsyncStorage.setItem('theme', nextTheme);
  };

  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  if (isFirstLaunch === null) {
    return null; // Still loading
  }

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      <NavigationContainer theme={currentTheme}>
        <StatusBar
          barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={currentTheme.colors.background}
        />
        {isFirstLaunch ? <OnboardingNavigator /> : <AppNavigator />}
      </NavigationContainer>
    </ThemeContext.Provider>
  );
};

export default App;
