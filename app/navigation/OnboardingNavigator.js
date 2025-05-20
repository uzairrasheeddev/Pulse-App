import React, {useContext} from 'react';
import {createStackNavigator} from '@react-navigation/stack';

// Import screens
import WelcomeScreen from '../screens/onboarding/WelcomeScreen';
import MoodQuestionScreen from '../screens/onboarding/MoodQuestionScreen';
import PermissionsScreen from '../screens/onboarding/PermissionsScreen';
import AppPreviewScreen from '../screens/onboarding/AppPreviewScreen';

// Import theme
import ThemeContext from '../theme/ThemeContext';

const Stack = createStackNavigator();

const OnboardingNavigator = () => {
  const {theme} = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: isDark ? '#121212' : '#FFFFFF',
        },
      }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="MoodQuestion" component={MoodQuestionScreen} />
      <Stack.Screen name="Permissions" component={PermissionsScreen} />
      <Stack.Screen name="AppPreview" component={AppPreviewScreen} />
    </Stack.Navigator>
  );
};

export default OnboardingNavigator;
