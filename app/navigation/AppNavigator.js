import React, {useContext} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Import screens
import MapScreen from '../screens/MapScreen';
import FeedScreen from '../screens/FeedScreen';
import TrendsScreen from '../screens/TrendsScreen';
import HelpScreen from '../screens/HelpScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AddPulseScreen from '../screens/AddPulseScreen';
import PulseDetailsScreen from '../screens/PulseDetailsScreen';

// Import theme
import ThemeContext from '../theme/ThemeContext';

// Create navigators
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack navigator for Map screen and related screens
const MapStackNavigator = () => {
  const {theme} = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="MapHome" component={MapScreen} />
      <Stack.Screen
        name="PulseDetails"
        component={PulseDetailsScreen}
        options={{
          headerShown: true,
          headerTitle: 'Pulse Details',
          headerTintColor: isDark ? '#FFFFFF' : '#333333',
          headerStyle: {
            backgroundColor: isDark ? '#121212' : '#FFFFFF',
          },
        }}
      />
      <Stack.Screen
        name="AddPulse"
        component={AddPulseScreen}
        options={{
          headerShown: true,
          headerTitle: 'Share Your Pulse',
          headerTintColor: isDark ? '#FFFFFF' : '#333333',
          headerStyle: {
            backgroundColor: isDark ? '#121212' : '#FFFFFF',
          },
        }}
      />
    </Stack.Navigator>
  );
};

// Main bottom tab navigator
const AppNavigator = () => {
  const {theme} = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#FFD93D', // Happy color
        tabBarInactiveTintColor: isDark ? '#AAAAAA' : '#666666',
        tabBarStyle: {
          backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF',
          borderTopColor: isDark ? '#333333' : '#E0E0E0',
          paddingBottom: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: isDark ? '#121212' : '#FFFFFF',
        },
        headerTintColor: isDark ? '#FFFFFF' : '#333333',
        tabBarLabelStyle: {
          fontFamily: 'System', // Use system font to avoid custom font issues
          fontSize: 12,
          fontWeight: '500', // Instead of relying on theme.fonts.medium
        },
      }}>
      <Tab.Screen
        name="Map"
        component={MapStackNavigator}
        options={{
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="map" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <Icon name="view-list" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Trends"
        component={TrendsScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <Icon name="chart-bar" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Help"
        component={HelpScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <Icon name="hand-heart" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <Icon name="account" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
